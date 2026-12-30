-- Apply to the existing table before deploying the updated contact function.
-- Fail atomically if the original service constraint has been renamed.
begin;
alter table public.leeqtech_enquiries
 add column product text not null default '' check (product in ('','Guad Books','OrganizeMe','HabConnect')),
 drop constraint leeqtech_enquiries_service_check,
 add constraint leeqtech_enquiries_service_check check (service in (
  'Training','Consulting','Development','AI technology','Data engineering','IT solutions','Automation','Not sure yet',
  'Guad Books demonstration','OrganizeMe enquiry','HabConnect enquiry','Product support','Business partnership','General enquiry'
 ));
create index leeqtech_enquiries_sender_time on public.leeqtech_enquiries (lower(email),created_at);
-- Serialise submissions by sender, including across Edge Function instances.
create function public.guard_leeqtech_enquiry() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(lower(new.email), 0));
 if (select count(*) from public.leeqtech_enquiries
     where lower(email)=lower(new.email) and created_at > now()-interval '10 minutes') >= 5
    or exists(select from public.leeqtech_enquiries
     where lower(email)=lower(new.email) and created_at > now()-interval '1 minute'
     and message=new.message and service=new.service and product=new.product)
 then
   raise sqlstate 'PT429' using message='Please wait before sending again';
 end if;
 return new;
end;
$$;
revoke all on function public.guard_leeqtech_enquiry() from public, anon, authenticated;
create trigger guard_leeqtech_enquiry before insert on public.leeqtech_enquiries
 for each row execute function public.guard_leeqtech_enquiry();
commit;

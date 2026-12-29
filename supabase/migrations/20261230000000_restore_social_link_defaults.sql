begin;

alter table public.site_settings
  add column if not exists whatsapp_community_url text default 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  add column if not exists facebook_url text default 'https://www.facebook.com/share/1L28BhZsWq/',
  add column if not exists youtube_url text default 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0';

alter table public.site_settings
  alter column whatsapp_community_url set default 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  alter column facebook_url set default 'https://www.facebook.com/share/1L28BhZsWq/',
  alter column youtube_url set default 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0';

insert into public.site_settings as existing_settings (
  id, site_name, tagline, whatsapp_community_url, facebook_url, youtube_url
)
values (
  'default_config',
  'BZ Education',
  'Your Pathway to Achievement.',
  'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  'https://www.facebook.com/share/1L28BhZsWq/',
  'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0'
)
on conflict (id) do update set
  whatsapp_community_url = coalesce(nullif(existing_settings.whatsapp_community_url, ''), excluded.whatsapp_community_url),
  facebook_url = coalesce(nullif(existing_settings.facebook_url, ''), excluded.facebook_url),
  youtube_url = coalesce(nullif(existing_settings.youtube_url, ''), excluded.youtube_url);

commit;

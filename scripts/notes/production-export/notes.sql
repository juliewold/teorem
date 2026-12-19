select id, subject_id, slug,
       encode(convert_to(coalesce(title,''),'UTF8'),'base64') as title_b64,
       encode(convert_to(coalesce(description,''),'UTF8'),'base64') as description_b64,
       folder_id, sort_order, subtopic_id,
       encode(convert_to(coalesce(content,''),'UTF8'),'base64') as content_b64,
       md5(coalesce(content,'')) as content_md5,
       case when content_json is null then null else encode(convert_to(content_json::text,'UTF8'),'base64') end as content_json_b64,
       case when content_json is null then null else md5(content_json::text) end as content_json_md5
from public.notes order by subject_id, sort_order nulls last, id;

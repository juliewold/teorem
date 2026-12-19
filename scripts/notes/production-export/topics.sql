select id, subject_id, encode(convert_to(name,'UTF8'),'base64') as name_b64, sort_order from public.topics order by subject_id, sort_order, id;

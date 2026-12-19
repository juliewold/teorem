select id, topic_id, encode(convert_to(name,'UTF8'),'base64') as name_b64, sort_order from public.subtopics order by topic_id, sort_order, id;

select id, subject_id, encode(convert_to(name,'UTF8'),'base64') as name_b64, topic_id, parent_id, sort_order, color_index from public.note_folders order by subject_id, sort_order nulls last, id;

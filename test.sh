#!/bin/bash

# curl -X POST \
#   "https://endframe-server.tail100ae8.ts.net/server/yunasha/blog/post" \
#   -H "Authorization: tungtungtungsahur6767" \
#   -H "Content-Type: application/json" \
#   -d '{
#   "date": "2027-01-01T01:30:00+07:00",
#   "title": "Happy New Year!",
#   "content": "2027, what does it bring? every year we wish for hope, and every year we only get disaspointed by it even more. what is the point of keep going?"
#   }'

# curl -X DELETE \
#   "https://endframe-server.tail100ae8.ts.net/server/yunasha/blog/delete/5" \
#   -H "Authorization: tungtungtungsahur6767"

# curl -X GET \
#   "https://endframe-server.tail100ae8.ts.net/server/yunasha/blog"

curl -X PATCH \
  "https://endframe-server.tail100ae8.ts.net/server/yunasha/blog/patch/3" \
  -H "Authorization: tungtungtungsahur6767" \
  -H "Content-Type: application/json" \
  -d '{
  "date": "2027-01-01T01:30:00+07:00",
  "content": "2027, what does it bring? every year we wish for hope, and every year we only get disaspointed by it even more. what is the point of keep going?"
  }'
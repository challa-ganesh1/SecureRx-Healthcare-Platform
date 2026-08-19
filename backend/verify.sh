
#!/bin/bash
API="http://localhost:5050"
SUFFIX=$(date +%s)
DOC_EMAIL="doc_$SUFFIX@test.com"
PAT_EMAIL="pat_$SUFFIX@test.com"
PHARM_EMAIL="pharm_$SUFFIX@test.com"

echo "🚀 Registering Doctor..."
DOC_TOKEN=$(curl -s -X POST $API/auth/register -H "Content-Type: application/json" -d "{\"email\": \"$DOC_EMAIL\", \"password\": \"123\", \"role\": \"doctor\", \"name\": \"Dr. Test\"}" | jq -r '.token')
echo "Token: $DOC_TOKEN"

echo "🚀 Registering Patient..."
PAT_TOKEN=$(curl -s -X POST $API/auth/register -H "Content-Type: application/json" -d "{\"email\": \"$PAT_EMAIL\", \"password\": \"123\", \"role\": \"patient\", \"name\": \"Pat Test\"}" | jq -r '.token')

echo "🚀 Registering Pharmacy..."
PHARM_TOKEN=$(curl -s -X POST $API/auth/register -H "Content-Type: application/json" -d "{\"email\": \"$PHARM_EMAIL\", \"password\": \"123\", \"role\": \"pharmacy\", \"name\": \"Pharm Test\"}" | jq -r '.token')

echo "🚀 Creating Rx..."
RX_ID=$(curl -s -X POST $API/doctor/create -H "Content-Type: application/json" -H "Authorization: $DOC_TOKEN" -d "{\"patientId\": \"$PAT_EMAIL\", \"medicine\": \"TestMeds\", \"dosage\": \"500mg\"}" | jq -r '._id')
echo "Rx ID: $RX_ID"

echo "🚀 Checking Patient History..."
curl -s -X GET $API/patient/history -H "Authorization: $PAT_TOKEN" | jq .

echo "🚀 Dispensing..."
curl -s -X POST $API/pharmacy/dispense -H "Content-Type: application/json" -H "Authorization: $PHARM_TOKEN" -d "{\"id\": \"$RX_ID\"}" | jq .

echo "✅ Done"

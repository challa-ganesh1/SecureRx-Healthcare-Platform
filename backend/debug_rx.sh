
#!/bin/bash
API="http://localhost:5050"
SUFFIX=$(date +%s)
DOC_EMAIL="doc_debug_$SUFFIX@test.com"
PAT_EMAIL="pat_debug_$SUFFIX@test.com"

echo "🚀 Registering Doctor..."
DOC_RES=$(curl -s -X POST $API/auth/register -H "Content-Type: application/json" -d "{\"email\": \"$DOC_EMAIL\", \"password\": \"123\", \"role\": \"doctor\", \"name\": \"Dr. Debug\"}")
echo "Response: $DOC_RES"
DOC_TOKEN=$(echo $DOC_RES | jq -r '.token')

echo "🚀 Registering Patient..."
PAT_RES=$(curl -s -X POST $API/auth/register -H "Content-Type: application/json" -d "{\"email\": \"$PAT_EMAIL\", \"password\": \"123\", \"role\": \"patient\", \"name\": \"Pat Debug\"}")
echo "Response: $PAT_RES"

echo "🚀 Creating Rx..."
RX_RES=$(curl -s -X POST $API/doctor/create -H "Content-Type: application/json" -H "Authorization: $DOC_TOKEN" -d "{\"patientId\": \"$PAT_EMAIL\", \"medicine\": \"DebugMeds\", \"dosage\": \"500mg\"}")
echo "Rx Response: $RX_RES"

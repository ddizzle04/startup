
#!/bin/bash

while getopts k:h:s: flag
do
    case "${flag}" in
        k) key=${OPTARG};;
        h) hostname=${OPTARG};;
        s) service=${OPTARG};;
    esac
done

if [[ -z "$key" || -z "$hostname" || -z "$service" ]]; then
    echo "Missing required parameter."
    exit 1
fi

echo "Building React application..."
npm run build || exit 1

echo "Clearing old files..."
ssh -i "$key" ubuntu@$hostname << ENDSSH
rm -rf services/${service}/public
mkdir -p services/${service}/public
ENDSSH

echo "Uploading React files..."
scp -r -i "$key" dist/. ubuntu@$hostname:services/$service/public/

echo "Deployment finished."

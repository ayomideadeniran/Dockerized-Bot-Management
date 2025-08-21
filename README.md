<!-- List for command for interacting with the assignment.  -->

# Bot Manager Test
## Build the image
docker build -t bot-image .
## Start a bot
./control.sh start USER_1

## List running bots
./control.sh list
## Stop a bot
./control.sh stop USER_1

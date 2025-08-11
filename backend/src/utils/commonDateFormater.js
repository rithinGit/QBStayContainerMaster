const dayjs = require("dayjs");
const relativeTime = require("dayjs/plugin/relativeTime");
const duration = require("dayjs/plugin/duration");
dayjs.extend(relativeTime);
dayjs.extend(duration);

const formatDateDifference = (dateStringComes)  => {
    let returnerString = "";
    try {
        const currentDateAndTime = dayjs();
        const theDbBasedDatetime = dayjs(dateStringComes);
        const intervalBetweenDate = dayjs.duration(currentDateAndTime.diff(theDbBasedDatetime));

        if (intervalBetweenDate.years() > 0) {
            returnerString = intervalBetweenDate.years() === 1 ? "1 Year" : `${intervalBetweenDate.years()} Years`;
        } else if (intervalBetweenDate.months() > 0 || intervalBetweenDate.days() > 9) {
            returnerString = theDbBasedDatetime.format("MMM D");
        } else if (intervalBetweenDate.days() > 1 && intervalBetweenDate.days() < 10) {
            returnerString = `${intervalBetweenDate.days()} Days`;
        } else if (intervalBetweenDate.days() === 1) {
            returnerString = "Yesterday";
        } else if (intervalBetweenDate.days() === 0) {
            returnerString = "Today";
        }
    } catch (error) {
        console.error("Error processing date:", error);
    }
    return returnerString;
}

module.exports = formatDateDifference;

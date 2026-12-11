const convertTo24HourFormat = (hour, period) => {
    let parsedHour = parseInt(hour, 10);
    if (period === 'PM' && parsedHour !== 12) {
        parsedHour += 12;
    }
    if (period === 'AM' && parsedHour === 12) {
        parsedHour = 0; 
    }
    return parsedHour.toString().padStart(2, '0');
};

module.exports = {
    convertTo24HourFormat
}
export const locationDataAlignOnStates = (locationArray = []) => {
    const groupedByState = {};

    locationArray.forEach(location => {
    const {
        location_state_id,
        location_state_name
    } = location;

    const stateKey = `${location_state_id}`;

    if (!groupedByState[stateKey]) {
        groupedByState[stateKey] = {
            location_state_id,
            location_state_name,
            locations: []
        };
    }

    groupedByState[stateKey].locations.push(location);
    });

    // Convert the grouped object into an array
    return Object.values(groupedByState);
};

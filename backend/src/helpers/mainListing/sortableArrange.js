const mysql = require('mysql2');

const sortableDataSqlFunction = (dropDownSorter , nearestLocationSort , distanceFromSortState) => {
    ////
    let returnSorterStringSqlData = '';
    ////
    if(dropDownSorter && dropDownSorter?.sortable_sort_by_data){
        ////
        dropDownSorter = dropDownSorter?.sortable_sort_by_data;
        ////
        switch (dropDownSorter) {
            case 1:
                returnSorterStringSqlData = "ORDER BY ad_master_main_hold.ad_master_main_id DESC";
                if (nearestLocationSort && nearestLocationSort.length > 5) {
                    returnSorterStringSqlData = nearestLocationSort;
                }
                break;
            case 2:
                returnSorterStringSqlData = "ORDER BY ad_master_main_hold.ad_master_main_updated_date DESC";
                break;
            case 3:
                returnSorterStringSqlData = "ORDER BY ad_master_custom_form_three.ad_master_custom_form_three_number_value ASC";
                break;
            case 4:
                returnSorterStringSqlData = "ORDER BY ad_master_custom_form_three.ad_master_custom_form_three_number_value DESC";
                break;
            case 5:
                if (distanceFromSortState === 1) {
                    returnSorterStringSqlData = "ORDER BY distance_from_location ASC";
                } else {
                    returnSorterStringSqlData = "ORDER BY ad_master_main_hold.ad_master_main_updated_date DESC";
                }
                break;
            default:
                returnSorterStringSqlData = "ORDER BY ad_master_main_hold.ad_master_main_updated_date DESC";
                break;
        }
        ////
    }
    ////
    return returnSorterStringSqlData;
    ////
};

module.exports = sortableDataSqlFunction;
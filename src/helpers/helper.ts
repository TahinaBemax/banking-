  export function getDays (){
    let days = [];
    days.push({label: "Day", value: "" })

    for (let day = 1; day <= 31; day++) {
        days.push({label: day, value: day })
    }

    return days;
  }

  export function getExpireYears (){
    let years = [];
    const now = new Date();
    let max = now.getFullYear() + 10;
    years.push({label: "Year", value: "" })
    
    for (let year = now.getFullYear(); year <= max; year++) {
        years.push({label: year, value: year })
    }

    return years;
  }


    export function getMonths (){
        return [
            {label: "Month", value: ""},
            {label: "January", value: 1},
            {label: "February", value: 2},
            {label: "March", value: 3},
            {label: "April", value: 4},
            {label: "May", value: 5},
            {label: "June", value: 6},
            {label: "July", value: 7},
            {label: "Aout", value: 8},
            {label: "September", value: 9},
            {label: "October", value: 10},
            {label: "November", value: 11},
            {label: "December", value: 12}
        ];
  }
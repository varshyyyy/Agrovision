var state_arr = new Array("Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", 
    "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", 
    "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", 
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", 
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry");

var s_a = new Array();
s_a[1]="Visakhapatnam | Vijayawada | Guntur | Nellore | Kurnool | Rajahmundry | Tirupati";
s_a[2]="Itanagar | Tawang | Ziro | Pasighat | Bomdila";
s_a[3]="Guwahati | Silchar | Dibrugarh | Jorhat | Tezpur";
s_a[4]="Patna | Gaya | Bhagalpur | Muzaffarpur | Purnia";
s_a[5]="Raipur | Bilaspur | Durg | Bhilai | Korba";
s_a[6]="Panaji | Margao | Vasco da Gama | Mapusa";
s_a[7]="Ahmedabad | Surat | Vadodara | Rajkot | Bhavnagar | Jamnagar";
s_a[8]="Gurgaon | Faridabad | Panipat | Ambala | Karnal | Hisar";
s_a[9]="Shimla | Manali | Dharamshala | Solan | Mandi";
s_a[10]="Ranchi | Jamshedpur | Dhanbad | Bokaro | Deoghar";
s_a[11]="Bengaluru | Mysuru | Mangaluru | Hubballi | Belagavi";
s_a[12]="Thiruvananthapuram | Kochi | Kozhikode | Thrissur | Kollam";
s_a[13]="Bhopal | Indore | Jabalpur | Gwalior | Ujjain";
s_a[14]="Mumbai | Pune | Nagpur | Nashik | Aurangabad";
s_a[15]="Imphal | Bishnupur | Thoubal | Ukhrul | Churachandpur";
s_a[16]="Shillong | Tura | Nongpoh | Jowai";
s_a[17]="Aizawl | Lunglei | Champhai | Serchhip";
s_a[18]="Kohima | Dimapur | Mokokchung | Tuensang";
s_a[19]="Bhubaneswar | Cuttack | Rourkela | Puri | Sambalpur";
s_a[20]="Ludhiana | Amritsar | Jalandhar | Patiala | Bathinda";
s_a[21]="Jaipur | Jodhpur | Udaipur | Kota | Bikaner";
s_a[22]="Gangtok | Namchi | Geyzing | Mangan";
s_a[23]="Chennai | Coimbatore | Madurai | Salem | Tiruchirappalli";
s_a[24]="Hyderabad | Warangal | Nizamabad | Karimnagar | Khammam";
s_a[25]="Agartala | Dharmanagar | Udaipur | Ambassa";
s_a[26]="Lucknow | Kanpur | Ghaziabad | Agra | Varanasi | Meerut";
s_a[27]="Dehradun | Haridwar | Roorkee | Haldwani | Nainital";
s_a[28]="Kolkata | Howrah | Durgapur | Asansol | Siliguri";
s_a[29]="Port Blair";
s_a[30]="Chandigarh";
s_a[31]="Daman | Diu | Silvassa";
s_a[32]="New Delhi | South Delhi | North Delhi | East Delhi | West Delhi | Central Delhi";
s_a[33]="Srinagar | Jammu | Anantnag | Baramulla";
s_a[34]="Leh | Kargil";
s_a[35]="Kavaratti";
s_a[36]="Puducherry | Karaikal | Mahe | Yanam";

function print_state(state_id){
    var option_str = document.getElementById(state_id);
    option_str.length=0;
    option_str.options[0] = new Option('Select State','');
    option_str.selectedIndex = 0;
    for (var i=0; i<state_arr.length; i++) {
        option_str.options[option_str.length] = new Option(state_arr[i], state_arr[i]);
    }
}

function print_city(city_id, city_index){
    var option_str = document.getElementById(city_id);
    option_str.length=0;
    option_str.options[0] = new Option('Select City','');
    option_str.selectedIndex = 0;
    var city_arr = s_a[city_index].split("|");
    for (var i=0; i<city_arr.length; i++) {
        option_str.options[option_str.length] = new Option(city_arr[i].trim(), city_arr[i].trim());
    }
}
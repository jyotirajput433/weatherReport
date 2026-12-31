import axios from 'axios';
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Enter city name: ', async(city)=>{
    const apiKey = '27cc1bdf0b33b014961dbb9e4b88c9a0';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{
        const res = await axios.get(url);
        console.log(`current temp of ${city} is ${res.data.main.temp} ℃`);
    }catch(err){
        console.log(err);
    } finally { 
        rl.close();
    }
});

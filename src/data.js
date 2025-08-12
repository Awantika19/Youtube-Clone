export const API_KEY = 'AIzaSyDhAmev3B25tV6v1K5zJcSPauLwKyt1ReU';

export const value_converter = (value)=>{
    if(value>=1000000){
        return Math.floor(value/1000000)+"M";
    }
    else if(value>=1000){
        return Math.floor(value/1000)+"K";
    }
    else{
        return value;
    }
}
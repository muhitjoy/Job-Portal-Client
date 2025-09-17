import axios from 'axios';
import React from 'react';
import useAuth from './useAuth'

const axiosInstance = axios.create({
    baseURL: 'https://career-code-server-steel.vercel.app'
})


const UseAxiosSecure = () => {

    const {user, signOutUser} = useAuth();

    axiosInstance.interceptors.request.use(config => {
        config.headers.authorization = `Bearer ${user.accessToken}`
        return config;
    })

    // response interceptor
    axios.interceptors.response.use(response => {
        return response ;
    }, error => {
        console.log(error);
        
        if(error.staus === 401){
            signOutUser()
            .then(() => {
                console.log('sign out user for 401 status code');
                
            })
            .catch(err => {
                console.log(err);
                
            })
            
        }
        
        return Promise.reject(error)
    }
)

    return axiosInstance;
};

export default UseAxiosSecure;
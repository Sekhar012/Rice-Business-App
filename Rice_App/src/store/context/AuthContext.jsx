import { createContext,useContext, useReducer, useEffect } from "react";
import authReducer from "../reducers/authReducer";
import { loginUser, registerUser, logoutUser } from "../../api/authApi";
import { useNavigate } from "react-router-dom";



// creating the store 
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();
console.log("context",AuthContext)//returns provider and consumer 

// creating initial state 
const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  role: null,
  loading: true,
  error: null,
};

// dispatch: action to reducers
// reducers :these pure function where action are carried out to update state variable
export const AuthProvider = ({ children }) => {
const [state, dispatch]=useReducer(authReducer,initialState);

// useeffect to get data feom local storage
let navigate=useNavigate()

useEffect(()=>{

  const token=localStorage.getItem('token');
  const user =localStorage.getItem('user');

//condition to check wether data exit or not
  if(token && user){
    try{
      // parse the data (converting stringfied fromat into readable fromat)
const userData = JSON.parse(user);

dispatch({type: 'LOGIN_SUCCESS', //action-->to reducers
          payload:{user: userData,token}, //information/data to passed to reducers
});

    // eslint-disable-next-line no-unused-vars
    } catch (error) {

        dispatch({ type: "LOADING_COMPLETE"});//action-->to reducers
    }
  } else {

dispatch({ type: "LOADING_COMPLETE"});// action to reducers
  }
},[]);// components loads onl onve at mounting phase(at initialty the browser is loaded)


  useEffect(() => {
        if (state.isAuthenticated && !state.loading) { // checking weather user is logged in or not
            if (state.role === 'admin') {
                return navigate('/admin') // checking weather user id admin
            } else if (state.role === 'vendor') {
                return navigate('/vendor');// // checking weather user id dealer
            } else
                return navigate('/shop'); //default naviagtion if user role is public
        }

    }, [state.isAuthenticated, state.role, state.loading])
//runs on change of variables in the dependecy array

//action
const login = async (email,password) =>{
  try{
    dispatch({type : 'LOGIN_START'});
    const { user, token } = await loginUser (email, password);
    dispatch({type : 'LOGIN_SUCCESS', payload :{user, token}} );
    return{success :true};
  }catch(error){
    dispatch({
      type:'LOGIN_ERROR',
      payload:error.message || 'Login failed',
    });
    return {success:false, error: error.message ||'login failed'};
  }
    };


    const register = async (userData) =>{
  try{
    dispatch({type : 'REGISTER_START'});
    const { user, token } = await registerUser (userData);
    dispatch({type : 'LOGIN_SUCCESS', payload :{user, token}} );
    return{success :true};
  }catch(error){
    dispatch({
      type:'REGISTER_ERROR',
      payload:error.message || 'Registation failed',
    });
    return {success:false, error:error.message ||'Registation failed'};
  }
    };

    const logout = ()=>{
      logoutUser();
      dispatch({type:'LOGOUT'});
      navigate('/shop');

    };
     const setUserAndToken = (user, token)=>{
      dispatch({type: 'LOGIN_SUCCESS',payload:{user,token}});

     };

     const value ={
      ...state,
      login,
      register,
      logout,
      setUserAndToken,
     };

     //show loader while checking auth
     if(state.loading)return <h6> loading...</h6>

     return <AuthContext.Provider value ={value}>{children}</AuthContext.Provider>
    }
     // eslint-disable-next-line react-refresh/only-export-components
     export const useAuth =()=>{
      const context = useContext(AuthContext);
      if(!context) throw new Error ('useAuth must be used within Authprovider');
      return context;
     };
    
    
    

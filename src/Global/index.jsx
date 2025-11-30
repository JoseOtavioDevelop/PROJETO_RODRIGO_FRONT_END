import { createGlobalStyle } from "styled-components";



const Global = createGlobalStyle`

@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');
 
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Roboto", sans-serif;
  }


    a {
        text-decoration: none;
    }

input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0 1000px #0f1528 inset !important;
  box-shadow: 0 0 0 1000px #0f1528 inset !important;
  -webkit-text-fill-color: #e9eef6 !important;
  caret-color: #e9eef6 !important;
}

input:-webkit-autofill::first-line {
  color: #e9eef6 !important;
}



`

export default Global;


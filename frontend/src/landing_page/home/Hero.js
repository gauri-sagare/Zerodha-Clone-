import React from "react";
function Herosec(){
    return(
        <div classname='container p-5'>
            <div classname='row text-center'>
                <div classname='col-12'>
                <img src='https://zerodha.com/static/images/landing.svg'alt='Hero image' classname='img-fluid mb-5' style={{maxWidth:'500px'}} />
                </div>
                <div classname='col-12'>
                <h1 classname='mt-5'>Invest in everything</h1>
                    <p classname='mb-4'>Online platform to invest in stocks ,derivatives,mutual funds,and more</p>
                    <button  className='p-2 btn btn-primary' style={{width:"20%",margin:"0 auto"}}>Signup now</button>
            </div>
            </div>
        </div>
    );

}
export default Herosec;
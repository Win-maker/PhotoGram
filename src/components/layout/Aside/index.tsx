import * as React from 'react';


const AsideBar: React.FunctionComponent = () => {
  return (
    <>
    <aside className='w-full h-full bg-slate-800 fixed'>
          <div className='w-[300px] h-full'>
          <h1 className='text-2xl text-white'>Chat App</h1>
          </div>
           
    </aside>
    </>
  ) ;
};

export default AsideBar;

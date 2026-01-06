import 'primereact/resources/themes/lara-light-blue/theme.css';  // tema
import 'primereact/resources/primereact.min.css';                  // estilos core
import 'primeicons/primeicons.css';                                // ícones
import 'primeflex/primeflex.css'; 
import 'primeflex/themes/primeone-light.css'; 
import './App.css';

import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon'
import { useState } from 'react';

function App() {

  const[pwd,setPwd] = useState(false)

  return (
    <>
      <div className='bg-orange-400 h-screen flex align-items-center justify-content-center px-3'>

        <form className='col-12 md:col-3 surface-0 p-3 border-round-md'>
          <h3 className='text-4x1'>Welcome <div className='orange'>  </div></h3>

          <label htmlFor="email" className='block uppercase text-sm mb-1'>Email</label>
          <InputText
            id='email'
            placeholder='email@orange.com'
            className='mb-3 w-full'
          />

          <label htmlFor="email" className='block uppercase text-sm mb-1'>Senha</label>
          <IconField iconPosition="left">
              <InputIcon 
                onClick={()=> setPwd(!pwd)}
                className={pwd ? 'pi pi-eye-slash' : 'pi pi-eye'}
              />
              <InputText 
                id='senha'
                type={pwd ? 'text' : 'password'}
                placeholder="******" 
                className='mb-3 w-full flex'
              />
          </IconField>

          <Button 
            label='Entrar' 
            type='submit' 
            className='w-full'
            severity="warning" 
          />
        </form>

      </div>
    </>
  );
}

export default App;
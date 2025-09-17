import React, { useState, useCallback } from 'react';
import { Form, FormLayout, Checkbox, TextField, Button } from '@shopify/polaris';

const Cron = () => {
  const [data, setData] = useState({email:''});

  const handleSubmit = useCallback(() => {
    console.log(data)
  }, []);

  const handleEmailChange = (e)=>{
    setData((prev)=>({...prev,email:e}))
  }

  return (
    <div style={{width:"80vw",height:"40vh",display:'flex',justifyContent:'center',alignItems:'center'}}>
        <Form onSubmit={handleSubmit}>
            <FormLayout>
                <TextField
                value={data.email}
                onChange={handleEmailChange}
                label="Email"
                type="email"
                autoComplete="email"
                helpText={
                    <span>
                    We’ll use this email address to inform for your reminder
                    </span>
                }
                />

                <Button submit>Submit</Button>
            </FormLayout>
        </Form>
    </div>
  );
};

export default Cron;

import React, { useState } from 'react';
import { Box, Button, Grid, Paper, TextField, Typography, InputAdornment } from '@mui/material';
import { useForm } from 'react-hook-form';

interface FormData {
  email: string;
  text: string;
}

const CodeGeneratorOutput: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    mode: 'onTouched',
    defaultValues: { email: '', text: '' },
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      sx={{ height: '100vh', width: '100vw', margin: 0 }}
    >
      <Paper
        elevation={24}
        sx={{
          padding: '2rem',
          fontSize: '1.25rem',
          marginTop: '2rem',
          backgroundColor: '#fff',
          width: '100%',
          maxWidth: '600px',
        }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography
                sx={{
                  color: 'black',
                  fontSize: 30,
                  fontWeight: 'bold',
                  fontStyle: 'normal',
                  fontFamily: 'Arial',
                }}
              >
                Login With
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Button variant="contained" color="primary" size="large" fullWidth>
                Google
              </Button>
            </Grid>
            <Grid item xs={6}>
              <Button variant="contained" color="secondary" size="large" fullWidth>
                Apple
              </Button>
            </Grid>
            <Grid item xs={12}>
              <Typography
                sx={{
                  color: 'black',
                  fontSize: 20,
                  fontWeight: 'normal',
                  fontStyle: 'normal',
                  fontFamily: 'Verdana',
                }}
              >
                Email
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <TextField
                {...register('email', {
                  required: true,
                  pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                })}
                fullWidth
                size="small"
                placeholder="Enter your email"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  color: 'black',
                  fontSize: 20,
                  fontWeight: 'normal',
                  fontStyle: 'normal',
                  fontFamily: 'Verdana',
                }}
              >
                Password
              </Typography>
            </Grid>
            <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="text" color="primary">
                Forgot Password?
              </Button>
            </Grid>
            <Grid item xs={12}>
              <TextField
                {...register('text', {
                  required: true,
                  minLength: 2,
                  maxLength: 50,
                  pattern: /^[a-zA-Z0-9_]+$/,
                })}
                fullWidth
                size="small"
                placeholder="Enter Your Password"
                type="password"
                error={!!errors.text}
                helperText={
                  errors.text?.type === 'required'
                    ? 'This field is required'
                    : errors.text?.type === 'pattern'
                    ? 'Field must contain only letters, numbers, and underscores'
                    : errors.text?.message
                }
              />
            </Grid>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                variant="contained"
                color="success"
                size="large"
                type="submit"
                disabled={Object.keys(errors).length > 0}
                fullWidth
              >
                Submit
              </Button>
            </Grid>
            <Grid item xs={12}>
              <Typography
                sx={{
                  color: 'black',
                  fontSize: 20,
                  fontWeight: 'normal',
                  fontStyle: 'normal',
                  fontFamily: 'Verdana',
                }}
              >
                Don't have an account?Sign up
              </Typography>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default CodeGeneratorOutput;

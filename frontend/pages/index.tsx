import React, { useEffect, useState } from 'react';
import { Container, Paper, Typography, Divider, Grid, Button, List, ListItem, ListItemText } from '@mui/material';
import DynamicForm from '../src/components/DynamicForm';
import schema from '../public/schema.json';

export default function Home() {
  const [submissions, setSubs] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('submissions');
    if (saved) setSubs(JSON.parse(saved));
  }, []);

  const onSubmit = (data:any) => {
    const next = [...submissions, { ...data, createdAt: new Date().toISOString() }];
    setSubs(next);
    localStorage.setItem('submissions', JSON.stringify(next));
  };

  return (
    <Container maxWidth="md" sx={{py:4}}>
      <Paper sx={{p:3}}>
        <Typography variant="h5">Dynamic Signup Form</Typography>
        <Divider sx={{my:2}} />
        <DynamicForm schema={schema} onSubmit={onSubmit} />
      </Paper>

      <Paper sx={{p:2, mt:3}}>
        <Typography variant="h6">Saved Submissions</Typography>
        <List>
          {submissions.map((s,i)=>(
            <ListItem key={i} divider>
              <ListItemText primary={s.fullName || s.name} secondary={JSON.stringify(s)} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { TextField, Button, RadioGroup, FormControlLabel, Radio, FormControl, FormLabel, MenuItem, Select, InputLabel } from '@mui/material';

type Field = {
  key: string;
  label: string;
  type: string;
  required?: boolean;
  default?: any;
  options?: string[];
};

export default function DynamicForm({ schema, onSubmit }: any) {
  const defaultValues = schema.fields.reduce((acc: any, f: Field)=> ({...acc, [f.key]: f.default ?? ''}), {});
  const { control, handleSubmit } = useForm({ defaultValues });

  const renderField = (f: Field) => {
    switch(f.type) {
      case 'TEXT':
        return <Controller name={f.key} control={control} rules={{ required: f.required }} render={({ field, fieldState })=> (
          <TextField {...field} label={f.label} fullWidth margin="normal" error={!!fieldState.error} helperText={fieldState.error ? 'Required' : ''} />
        )} />;
      case 'LIST':
        return <Controller name={f.key} control={control} rules={{ required: f.required }} render={({ field })=> (
          <FormControl fullWidth margin="normal">
            <InputLabel>{f.label}</InputLabel>
            <Select {...field} label={f.label}>
              {f.options?.map((o)=> <MenuItem key={o} value={o}>{o}</MenuItem>)}
            </Select>
          </FormControl>
        )} />;
      case 'RADIO':
        return <Controller name={f.key} control={control} rules={{ required: f.required }} render={({ field })=> (
          <FormControl component="fieldset" margin="normal">
            <FormLabel component="legend">{f.label}</FormLabel>
            <RadioGroup {...field} row>
              {f.options?.map(o=> <FormControlLabel key={o} value={o} control={<Radio />} label={o} />)}
            </RadioGroup>
          </FormControl>
        )} />;
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {schema.fields.map((f: Field)=> <div key={f.key}>{renderField(f)}</div>)}
      <Button type="submit" variant="contained" sx={{mt:2}}>Submit</Button>
    </form>
  );
}

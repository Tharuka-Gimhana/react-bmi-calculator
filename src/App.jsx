import {
  Button,
  CardActions,
  CardContent,
  CardHeader,
  TextField,
  Typography,
} from "@mui/material";
import Card from "@mui/material/Card";
import Alert from "@mui/material/Alert";
import { useState } from "react";
import Stack from '@mui/material/Stack';


function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBMI] = useState(0);


  function reset() {
    setHeight('')
    setWeight('')
    setBMI(0)
  }

  function calculateBMI() {
    if (weight > 0 && height > 0) {
      const heightM = height / 100;
      const bmiValue = weight / (heightM * heightM);
      setBMI(bmiValue.toFixed(2));
    }
  }


  return (
    <div className="container">
      <Card className="bmi__body">
        <CardHeader title="BMI Calculator" />
        <CardContent>
          <Stack spacing={2}>
            <TextField
              label="Weight (Kg)"
              required="true"
              type="number"
              variant="outlined"
              value={weight}
              onChange={event => setWeight(event.target.value)}
            />
            <TextField
              label="Height (cm)"
              required
              type="number"
              variant="outlined"
              value={height}
              onChange={event => setHeight(event.target.value)}
            />
          </Stack>
        </CardContent>
        <CardActions className="bmi__footer">
          <Button variant="contained" onClick={calculateBMI}>Calculate</Button>
          <Button variant="contained" onClick={reset}>Reset</Button>
        </CardActions>

      {bmi > 0 && (        
        <Typography variant="h6" align="center" sx={{mt: 2}}>Your BMI: {bmi}</Typography>
      )}
      </Card>
    </div>
  );
}

export default App;

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

export default function Prayers({ title, Time, Imag }) {
  return (
    <Card style={{ borderRadius: "10px", maxWidth:"200px", height:"300px"}} 
    sx={{margin:{xs:5, sm: 5}}}>
      <CardMedia
        style={{}}
        sx={{ height: 140 ,width: 300 }}
        image={Imag}
        title="green iguana"
      />
      <CardContent>
        <h2>
          {title}
        </h2>
        <Typography variant="h3" sx={{ color: "text.secondary" , fontSize:"30px"}}>
          {Time}
        </Typography>
      </CardContent>
    </Card>
  );
}

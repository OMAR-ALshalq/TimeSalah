import Prayres from "./Prayers";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Box from "@mui/material/Box";

import { useState, useEffect } from "react";
import axios from "axios";
import moment from "moment";
import "moment/dist/locale/ar-dz";
moment.locale("ar");
const XS = "100%";
const SM = "75%";
const MD = "50%";

function convertTo12Hour(time24) {
  const [hours, minutes] = time24.split(":");
  const date = new Date();
  date.setHours(parseInt(hours));
  date.setMinutes(parseInt(minutes));

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

const Syria = ["Damascus", "Hummus", "Hama"];
const Lebanon = ["Beirut", "Tripoli", "Baelabak"];
const Jordan = ["Eamaan", "Aqaba", "Irbid"];

export default function MainContent() {
  const [cityAPi, setcityAPi] = useState();
  const [timings, settimings] = useState({
    Fajr: "",
    Dhuhr: "",
    Asr: "",
    Sunset: "",
    Isha: ""
  });
  const [nextPrayerIndex, setnextPrayerIndex] = useState(2);
  const [RemainingTime, setRemainingTime] = useState("");
  const [timetodye, settimetodye] = useState();
  const [selectedCountry, setSelectedCountry] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");

  const prayersArray = [
    { key: "Fajr", displayName: "الفجر" },
    { key: "Dhuhr", displayName: "الضهر" },
    { key: "Asr", displayName: "العصر" },
    { key: "Sunset", displayName: "المغرب" },
    { key: "Isha", displayName: "العشاء" }
  ];

  const [ImageSyria] = useState({
    Image1: "/Imag/image.png",
    Image2: "/Imag/images2.jpeg",
    Image3: "/Imag/images3.jpeg",
    Image4: "/Imag/images4.jpeg",
    Image5: "/Imag/images5.jpeg"
  });
  const [ImageLebanon] = useState({
    Image1: "/Imag/imagesB1.jpg",
    Image2: "/Imag/imagesB2.jpeg",
    Image3: "/Imag/imagesB3.jpg",
    Image4: "/Imag/imagesB4.jpg",
    Image5: "/Imag/imagesB5.webp"
  });
  const [ImageJordan] = useState({
    Image1: "/Imag/imagesJ1.jpg",
    Image2: "/Imag/imagesJ2.jpg",
    Image3: "/Imag/imagesJ3.jpg",
    Image4: "/Imag/imagesJ4.jpg",
    Image5: "/Imag/imagesJ5.jpg"
  });

  const [MainImage, setMainImage] = useState("");

  const getTimings = async () => {
    const data = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity/11-13-2025?city=${cityAPi}&country=${selectedCountry}`
    );
    settimings(data.data.data.timings);
  };

  useEffect(() => {
    getTimings();
  }, [selectedCity]);

  const handleChangeCountry = (event) => {
    const country = event.target.value;
    setSelectedCountry(country);

    if (country === "Syria") {
      setCities(Syria);
      setMainImage(ImageSyria);
    } else if (country === "Lebanon") {
      setCities(Lebanon);
      setMainImage(ImageLebanon);
    } else if (country === "Jordan") {
      setCities(Jordan);
      setMainImage(ImageJordan);
    }
    // else if (country === "Lebanon") setCities(Lebanon);
    // else if (country === "Jordan") setCities(Jordan);
  };

  useEffect(() => {
    let interval = setInterval(() => {
      setupCountdownTimer();
    }, 1000);

    const t = moment();
    settimetodye(t.format("hh:m | MMM Do YYYY"));

    return () => {
      clearInterval(interval);
    };
  }, [timings]);

  const setupCountdownTimer = () => {
    const momentNow = moment();
    let PrayerIndex = 3;

    if (
      momentNow.isAfter(moment(timings["Fajr"], "HH:mm")) &&
      momentNow.isBefore(moment(timings["Dhuhr"], "HH:mm"))
    ) {
      PrayerIndex = 1;
    } else if (
      momentNow.isAfter(moment(timings["Dhuhr"], "HH:mm")) &&
      momentNow.isBefore(moment(timings["Asr"], "HH:mm"))
    ) {
      PrayerIndex = 2;
    } else if (
      momentNow.isAfter(moment(timings["Asr"], "HH:mm")) &&
      momentNow.isBefore(moment(timings["Sunset"], "HH:mm"))
    ) {
      PrayerIndex = 3;
    } else if (
      momentNow.isAfter(moment(timings["Sunset"], "HH:mm")) &&
      momentNow.isBefore(moment(timings["Isha"], "HH:mm"))
    ) {
      PrayerIndex = 4;
    } else {
      PrayerIndex = 0;
    }

    setnextPrayerIndex(PrayerIndex);

    const nextPrayerObject = prayersArray[PrayerIndex];
    const nextPrayerTimer = timings[nextPrayerObject.key];
    const nextPrayerTimerMoment = moment(nextPrayerTimer, "hh:mm");

    let remainingTime = moment(nextPrayerTimer, "hh:mm").diff(momentNow);

    if (remainingTime < 0) {
      const midnightDiff = moment("23:59:59", "hh:mm:ss").diff(momentNow);
      const fajerTOMidnightDiff = nextPrayerTimerMoment.diff(
        moment("00:00:00", "hh:mm:ss")
      );
      const totalDiffernce = midnightDiff + fajerTOMidnightDiff;
      remainingTime = totalDiffernce;
    }

    const durationRemainingTime = moment.duration(remainingTime);

    setRemainingTime(
      `${durationRemainingTime.hours()}:${durationRemainingTime.minutes()}:${durationRemainingTime.seconds()}`
    );
  };

  const handleChangeCity = (event) => {
    setSelectedCity(event.target.value);
    setcityAPi(event.target.value);
  };
  // sx={{ marginTop: { xs: 5 }, textAlign: "center" }}
  return (
    <div style={{ width: "100%" }}>
      <Grid container style={{ background: "" }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ marginTop: { xs: 15 }, textAlign: "center" }}>
            <div>
              <h2>{timetodye}</h2>
              <h1>
                {selectedCountry} | {cityAPi}
              </h1>
            </div>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ textAlign: { xs: "center" }, marginTop: { xs: 15 } }}>
            <div>
              <h2>
                متبقي على صلاة {prayersArray[nextPrayerIndex].displayName}
              </h2>
              <h1>{RemainingTime}</h1>
            </div>
          </Box>
        </Grid>
      </Grid>

      <Divider style={{ borderColor: "white", opacity: "0.1" }}></Divider>

      <Stack
        direction={{ xs: "column", sm: "row", md: "row", lg: "row", xl: "row" }}
        justifyContent={"space-around"}
        useFlexGap
        style={{ background: "", width: "100%", marginTop: "20px" }}
        sx={{
          justifyContent: { xs: "center" },
          alignItems: { xs: "center" },
          flexWrap: { sm: "wrap", md: "wrap", lg: "nowrap", xl: "nowrap" }
        }}
      >
        <Prayres
          title="الفجر"
          Time={convertTo12Hour(timings.Fajr)}
          Imag={MainImage.Image1}
        />
        <Prayres
          title="الظهر"
          Time={convertTo12Hour(timings.Dhuhr)}
          Imag={MainImage.Image2}
        />
        <Prayres
          title="العصر"
          Time={convertTo12Hour(timings.Asr)}
          Imag={MainImage.Image3}
        />
        <Prayres
          title="المغرب"
          Time={convertTo12Hour(timings.Sunset)}
          Imag={MainImage.Image4}
        />
        <Prayres
          title="العشاء"
          Time={convertTo12Hour(timings.Isha)}
          Imag={MainImage.Image5}
        />
      </Stack>

      <Stack
        direction={{
          xs: "column",
          sm: "column",
          md: "column",
          lg: "row",
          xl: "row"
        }}
        justifyContent={{ xs: "center" }}
        alignItems={{ xs: "center" }}
      >
        <FormControl
          fullWidth
          sx={{
            mt: "10px",
            ml: "7px",
            width: { xs: XS, sm: SM, md: "50%", lg: "30%" }
          }}
        >
          <InputLabel id="demo-simple-select-label">
            <span style={{ color: "white" }}>البلد</span>
          </InputLabel>
          <Select
            style={{ color: "white" }}
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={selectedCountry}
            label="Age"
            onChange={handleChangeCountry}
          >
            <MenuItem value="Syria">Syria</MenuItem>
            <MenuItem value="Lebanon">Lebanon</MenuItem>
            <MenuItem value="Jordan">Jordan</MenuItem>
          </Select>
        </FormControl>

        <FormControl
          fullWidth
          sx={{
            mt: "10px",
            width: { xs: XS, sm: SM, md: "50%", lg: "30%" }
          }}
        >
          <InputLabel id="demo-simple-select-label">
            <span style={{ color: "white" }}>المدينة</span>
          </InputLabel>
          <Select
            style={{ color: "white" }}
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={selectedCity}
            label="Age"
            onChange={handleChangeCity}
          >
            {cities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
    </div>
  );
}

import React from "react";
import Card from "./components/card.jsx"

const App = () => {
  return (
    <div className="m">
      <div className="parent">
        <Card img='https://www.pngplay.com/wp-content/uploads/3/Amazon-Logo-Transparent-PNG.png' c_name="Amazon" time="5 days ago" role="Senior UI/UX Designer" type1="Part-Time" type2="Senior Level" salary="$120/hr" location="Mumbai, India" />
        <Card img='https://yt3.googleusercontent.com/bAseQlKvNmjdLQrvYWm_q3QDp8C8YKyYI-nYJewgOkPi0JU1_3X9oFgjrEdzkOlXzLGFxFbnsw=s900-c-k-c0x00ffffff-no-rj' c_name="Google" time="30 days ago" role="Graphic Designer" type1="Part-Time" type2="Flexibal Schedule" salary="$150-220k/hr" location="Kachi, India" />
        <Card img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-zdLpQ1XogOHnpR9MuW1MD9oXYxuPS5FCgQ&s' c_name="Dribble" time="18 days ago" role="Senior Motion Designer" type1="Contract" type2="Remote" salary="$85/hr" location="chennai, India" />
      </div>
      <div className="parent">
        <Card img='https://play-lh.googleusercontent.com/hoVBnPBRehmXsCqESLXRH2E3OTxklkwKZlb1psn7imm0VUSobn2nevS9RRFWb9GM4-o' c_name="Figma" time="5 days ago" role="UX Designer" type1="Full-Time" type2="In Office" salary="$220-250k/hr" location="Banglore, India" />
        <Card img='https://media.licdn.com/dms/image/v2/C560BAQFhfl32crIGIw/company-logo_200_200/company-logo_200_200/0/1630637496980/airbnb_logo?e=2147483647&v=beta&t=DM3Ato8740GzY9eDPP_-yOTo68rXQlVD9YK4n3hR3Is' c_name="Airbnb" time="5 days ago" role="Junior UI/UX Designer" type1="Contract" type2="Remote" salary="$100/hr" location="Delhi, India" />
        <Card img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBOxFuTWkNpYq17xxlRrnqqjdZ_b3B6NX-iQ&s' c_name="Apple" time="5 days ago" role="Graphic Designer" type1="Full-Time" type2="Flexibal Schedule" salary="$85-120/hr" location="Kerala, India" />

      </div>
    </div>
  );
};

export default App;

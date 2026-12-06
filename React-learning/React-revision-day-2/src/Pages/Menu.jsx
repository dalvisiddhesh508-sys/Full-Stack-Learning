
  const handleSubmit = () => {
    setSubmitClicked(true)
    console.log("Name:", name);
    console.log("Number:", number);
    console.log("Age:", age);
    console.log("Address:", address);
    console.log("Country:", country);
    console.log("Subject 1:", sub1);
    console.log("Subject 2:", sub2);
    console.log("Subject 3:", sub3);
  };

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => {
            handleNameChange(event);
          }}
        />
        <br />
        <br />
        <input
          type="number"
          placeholder="number"
          value={number}
          onChange={(event) => {
            handleNumberChange(event);
          }}
        />
        <input
          type="number"
          placeholder="age"
          value={age}
          onChange={(event) => {
            handleAgeChange(event);
          }}
        />
        <input
          type="text"
          placeholder="address "
          value={address}
          onChange={(event) => {
            handleAddressChange(event);
          }}
        />

        <input
          type="text"
          placeholder="country"
          value={country}
          onChange={(event) => {
            handleCountryChange(event);
          }}
        />
        <input
          type="text"
          placeholder="subject 1"
          value={sub1}
          onChange={(event) => {
            handleSub1Change(event);
          }}
        />
        <input
          type="text"
          placeholder="subject 2"
          value={sub2}
          onChange={(event) => {
            handleSub2Change(event);
          }}
        />
        <input
          type="text"
          placeholder="subject 3"
          value={sub3}
          onChange={(event) => {
            handleSub3Change(event);
          }}
        />
        <button onClick={handleSubmit}>submit</button>
      </div>

      {submitClicked && <div>
        <h1>Details</h1>
        <p>Name: {name}</p>
        <p>Number: {number}</p>
        <p>Age: {age}</p>
        <p>Address: {address}</p>
        <p>Country: {country}</p>
        <p>Subject 1: {sub1}</p>
        <p>Subject 2: {sub2}</p>
        <p>Subject 3: {sub3}</p>
      </div>}
    </>
  );



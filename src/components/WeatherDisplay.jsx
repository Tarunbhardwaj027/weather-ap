function WeatherDisplay({ data, loading, error }) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (!data) return null;
  
    return (
      <div>
        <h2>{data.name}</h2>
        <p>{data.weather[0].main}</p>
        <p>{data.main.temp}°C</p>
      </div>
    );
  }
  
  export default WeatherDisplay;
  
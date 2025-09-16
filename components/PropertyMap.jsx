// 'use client';
// import { useEffect, useState } from 'react';
// import 'mapbox-gl/dist/mapbox-gl.css';
// import Map, { Marker } from 'react-map-gl';
// import { setDefaults, fromAddress } from 'react-geocode';
// import Spinner from './Spinner';
// import Image from 'next/image';
// import pin from '@/assets/images/pin.svg';

// const PropertyMap = ({ property }) => {
//   const [lat, setLat] = useState(null);
//   const [lng, setLng] = useState(null);
//   const [viewport, setViewport] = useState({
//     latitude: 0,
//     longitude: 0,
//     zoom: 12,
//     width: '100%',
//     height: '500px',
//   });
//   const [loading, setLoading] = useState(true);
//   const [geocodeError, setGeocodeError] = useState(false);

//   setDefaults({
//     key: process.env.NEXT_PUBLIC_GOOGLE_GEOCODING_API_KEY,
//     language: 'en',
//     region: 'us',
//   });

//   useEffect(() => {
//     const fetchCoords = async () => {
//       try {
//         const res = await fromAddress(
//           `${property.location.street} ${property.location.city} ${property.location.state} ${property.location.zipcode}`
//         );

//         //  Check for results
//         if (res.results.length === 0) {
//           // No results found
//           setGeocodeError(true);
//           setLoading(false);
//           return;
//         }

//         const { lat, lng } = res.results[0].geometry.location;

//         setLat(lat);
//         setLng(lng);
//         setViewport({
//           ...viewport,
//           latitude: lat,
//           longitude: lng,
//         });

//         setLoading(false);
//       } catch (error) {
//         console.log(error);
//         setGeocodeError(true);
//         setLoading(false);
//       }
//     };

//     fetchCoords();
//   }, []);

//   if (loading) return <Spinner loading={loading} />;

//   // Handle case where geocoding failed
//   if (geocodeError) {
//     return <div className='text-xl'>No location data found</div>;
//   }

//   return (
//     !loading && (
//       <Map
//         mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
//         mapLib={import('mapbox-gl')}
//         initialViewState={{
//           longitude: lng,
//           latitude: lat,
//           zoom: 15,
//         }}
//         style={{ width: '100%', height: 500 }}
//         mapStyle='mapbox://styles/mapbox/streets-v9'
//       >
//         <Marker longitude={lng} latitude={lat} anchor='bottom'>
//           <Image src={pin} alt='location' width={40} height={40} />
//         </Marker>
//       </Map>
//     )
//   );
// };
// export default PropertyMap;


'use client';
import { useEffect, useState } from 'react';
import 'mapbox-gl/dist/mapbox-gl.css';
import Map, { Marker } from 'react-map-gl';
import Spinner from './Spinner';
import Image from 'next/image';
import pin from '@/assets/images/pin.svg';

const PropertyMap = ({ property }) => {
  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [loading, setLoading] = useState(true);
  const [geocodeError, setGeocodeError] = useState(false);

  useEffect(() => {
    const fetchCoords = async () => {
      try {
        // Build Mapbox Geocoding API request
        const address = `${property.location.street} ${property.location.city} ${property.location.state} ${property.location.zipcode}`;
        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          address
        )}.json?country=NG&language=en&access_token=${process.env.NEXT_PUBLIC_MAPBOX_TOKEN}`;

        const res = await fetch(url);
        const data = await res.json();

        if (!data.features || data.features.length === 0) {
          setGeocodeError(true);
          setLoading(false);
          return;
        }

        const [lng, lat] = data.features[0].center;

        setLat(lat);
        setLng(lng);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setGeocodeError(true);
        setLoading(false);
      }
    };

    fetchCoords();
  }, [property]);

  if (loading) return <Spinner loading={loading} />;

  if (geocodeError) {
    return <div className='text-xl'>No location data found</div>;
  }

  return (
    <Map
      mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      mapLib={import('mapbox-gl')}
      initialViewState={{
        longitude: lng,
        latitude: lat,
        zoom: 15,
      }}
      style={{ width: '100%', height: 500 }}
      mapStyle='mapbox://styles/mapbox/streets-v11'
    >
      <Marker longitude={lng} latitude={lat} anchor='bottom'>
        <Image src={pin} alt='location' width={40} height={40} />
      </Marker>
    </Map>
  );
};

export default PropertyMap;

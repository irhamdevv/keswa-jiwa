import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet";
import logopsc from "../../assets/img/psc.png"
// import incoming from "../../assets/img/incoming-call.gif"
import incoming from "../../assets/img/giphy.gif"
import Bawah from "./Bawah.jsx";


function MonitoringEmergnecy() {
    const mapRef = useRef(null);

    useEffect(() => {
        const loadGoogleMapsScript = () => {
            if (window.google) {
                initMap();
                return;
            }

            const script = document.createElement("script");
            script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyB9P9tq6Pghyj56ME7e9lSfdCeNEFKGXq4`;
            script.async = true;
            script.defer = true;
            script.onload = initMap;
            document.head.appendChild(script);
        };

        const initMap = () => {
            const center = { lat: -8.599525, lng: 116.114066 }; // RSUD Kota Mataram

            const map = new window.google.maps.Map(mapRef.current, {
                center,
                zoom: 14,
                disableDefaultUI: false,
                mapTypeId: "roadmap",
            });

            // Traffic Layer
            const trafficLayer = new window.google.maps.TrafficLayer();
            trafficLayer.setMap(map);

            // Marker RSUD Kota Mataram
            const markerStart = new window.google.maps.Marker({
                position: center,
                map,
                title: "RSUD Kota Mataram",
                icon: {
                    url: logopsc,
                    scaledSize: new window.google.maps.Size(50, 50),
                },
            });

            const infoStart = new window.google.maps.InfoWindow({
                content: `<div style="font-family:sans-serif;">
          <h3 style="margin:0;color:#1976d2;">🏥 RSUD Kota Mataram</h3>
          <p style="margin:5px 0 0 0;">Lokasi Awal</p>
        </div>`,
            });

            markerStart.addListener("click", () => infoStart.open(map, markerStart));
            //   infoStart.open(map, markerStart);

            // Destination marker with info window
            const destinationPos = { lat: -8.574323, lng: 116.078823 };

            const markerEnd = new window.google.maps.Marker({
                position: destinationPos,
                map,
                title: "Emergency Location",
                icon: {
                    url: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
                    scaledSize: new window.google.maps.Size(50, 50),
                },
            });

            // We'll create infoEnd later after getting distanceText
            let infoEnd = null;

            // Directions Service
            const directionsService = new window.google.maps.DirectionsService();
            const directionsRenderer = new window.google.maps.DirectionsRenderer({
                map,
                suppressMarkers: true,
                polylineOptions: {
                    strokeColor: "orangered",  // red color
                    strokeOpacity: 1.0,
                    strokeWeight: 5,
                    icons: [{
                        icon: {
                            path: 'M 0,-1 0,1',  // simple vertical dash
                            strokeOpacity: 1,
                            scale: 4
                        },
                        offset: '0',
                        repeat: '20px'  // space between dashes
                    }]
                }
            });

            directionsService.route(
                {
                    origin: center,
                    destination: destinationPos,
                    travelMode: window.google.maps.TravelMode.DRIVING,
                },
                (response, status) => {
                    if (status === "OK") {
                        directionsRenderer.setDirections(response);
                        const route = response.routes[0].legs[0];
                        const distanceText = route.distance.text;
                        // Move distance info to Emergency InfoWindow
                        infoEnd = new window.google.maps.InfoWindow({
                            content: `<div style=" 
                    padding:10px; 
                    border-radius:12px; 
                    box-shadow: 0 4px 12px rgba(0,0,0,0.2); 
                    background: linear-gradient(135deg, #ff6b6b, #ff8787);
                    color: #fff;
                    min-width: 220px;
                    text-align: left;
                ">
                    <div style="text-align:center; margin-bottom:8px;">
                    <center><img src='${incoming}' style="width:100px; height:100px;border-radius : 10px;" /> </center>
                    </div>
                    <h3 style="margin:0 0 8px 0; font-size:16px; font-weight:bold; text-align:center;">🚨 Emergency</h3>
                    <table style="width:100%; color:#fff; border-collapse: collapse; font-size:14px;">
                    <tr>
                        <td><strong>Nama</strong></td>
                        <td>Donal Bebek</td>
                    </tr>
                    <tr>
                        <td><strong>HP</strong></td>
                        <td>081234567890</td>
                    </tr>
                    <tr>
                        <td><strong>Status</strong></td>
                        <td>Emergency</td>
                    </tr>
                    <tr>
                        <td><strong>Jarak Rute</strong></td>
                        <td>${distanceText}</td>
                    </tr>
                    </table>
                </div>`,
                        });
                        infoEnd.open(map, markerEnd);

                        // Animate the dashed polyline
                        const polyline = directionsRenderer.getPolyline();
                        const icons = polyline.get('icons');
                        let count = 0;
                        setInterval(() => {
                            count = (count + 1) % 200;
                            icons[0].offset = count + '%';
                            polyline.set('icons', icons);
                        }, 100);
                    } else {
                        console.error("Directions request failed due to " + status);
                    }
                }
            );
        };

        loadGoogleMapsScript();
    }, []);

    return (
        <div style={{ fontFamily: 'Exo, sans-serif' }}>
            <Helmet>
                <link
                    href="https://fonts.googleapis.com/css2?family=Exo:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Helmet>
            <div
                ref={mapRef}
                style={{
                    height: "100vh",
                    width: "100%",
                    position: "fixed",
                    top: 0,
                    left: 0,
                }}
            />
            {/* Floating Emergency Messages */}
            <div className="fixed top-4 right-4 max-h-[600px] w-80 bg-white/90 backdrop-blur-md shadow-lg p-4 overflow-y-auto  z-50">
                <h4 className="font-bold text-red-600 mb-2">Emergency Patients</h4>
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-gray-300">
                            <th className="py-1 px-2">Nama</th>
                            <th className="py-1 px-2">HP</th>
                            <th className="py-1 px-2">Status</th>
                            <th className="py-1 px-2">Jarak</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-gray-200">
                            <td className="py-1 px-2">Donal Bebek</td>
                            <td className="py-1 px-2">081234567890</td>
                            <td className="py-1 px-2">Emergency</td>
                            <td className="py-1 px-2">2.5 km</td>
                        </tr>
                        
                        {/* Tambahkan pasien lain sesuai kebutuhan */}
                    </tbody>
                </table>
            </div>
            <Bawah />
        </div>
    );
}

export default MonitoringEmergnecy;

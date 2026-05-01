import React from 'react'

function Bawah() {
    return (
        <div className="fixed bottom-0 left-0 w-full bg-amber-50 flex justify-end items-center space-x-4 z-50 px-4 py-3">
            {/* Total Emergencies */}
            <div className="flex flex-col items-center bg-red-500 transform -skew-x-6 shadow-lg  p-3">
                <div className="transform skew-x-6 text-white text-lg font-bold">5</div>
                <div className="transform skew-x-6 text-white text-sm">Total Emergency</div>
            </div>

            {/* Ambulances */}
            <div className="flex flex-col items-center bg-green-500 transform -skew-x-6 shadow-lg  p-3">
                <div className="transform skew-x-6 text-white text-lg font-bold">3</div>
                <div className="transform skew-x-6 text-white text-sm">Ambulances Ready</div>
            </div>

            {/* Live Route */}
            <div className="flex flex-col items-center bg-blue-500 transform -skew-x-6 shadow-lg  p-3">
                <div className="transform skew-x-6 text-white text-lg font-bold">2.5 km</div>
                <div className="transform skew-x-6 text-white text-sm">Current Route</div>
            </div>

            {/* Active Patients */}
            <div className="flex flex-col items-center bg-purple-500 transform -skew-x-6 shadow-lg  p-3">
                <div className="transform skew-x-6 text-white text-lg font-bold">2</div>
                <div className="transform skew-x-6 text-white text-sm">Active Patients</div>
            </div>

            {/* Status Indicator */}
            <div className="flex flex-col items-center bg-orange-500 transform -skew-x-6 shadow-lg  p-3 animate-pulse">
                <div className="transform skew-x-6 text-white text-lg font-bold">LIVE</div>
                <div className="transform skew-x-6 text-white text-sm">Monitoring</div>
            </div>
        </div>
    )
}

export default Bawah

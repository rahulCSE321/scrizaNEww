const lat = 28.579237;
const lng = 77.315038;

export default function CompanyMap() {
    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4 ">
                <h2 className="text-3xl font-bold mb-6 text-center">
                    Our Office Location
                </h2>

                {/* MAP WRAPPER */}
                <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block rounded-2xl overflow-hidden shadow-lg border"
                >
                    {/* ADDRESS OVERLAY */}
                    <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-md max-w-[280px]">
                        <h4 className="font-semibold text-sm">
                            Scriza Private Limited
                        </h4>
                        <p className="text-xs text-gray-600 leading-snug mt-1">
                            Ground Floor, Logix Park, A-4-5, A Block,
                            Sector 16, Noida,
                            Uttar Pradesh – 201301
                        </p>
                    </div>

                    {/* GOOGLE MAP */}
                    <iframe
                        title="Company Location"
                        src={`https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`}
                        className="w-full h-[300px] sm:h-[400px]"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </a>
            </div>
        </section>
    );
}
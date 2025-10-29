

import React from 'react';

const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const MapSection: React.FC = () => {
    return (
        <section className="bg-white py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                            Trouvez votre point de collecte le plus proche
                        </h1>
                        <p className="mt-4 text-lg text-gray-600">
                            Localisez facilement le point de collecte le plus proche pour déposer vos déchets recyclables en toute simplicité.
                        </p>
                        <div className="mt-8 relative max-w-lg mx-auto md:mx-0">
                             <input 
                                type="text"
                                placeholder="Rechercher une adresse, une ville..."
                                className="w-full py-4 pl-12 pr-4 text-lg border-2 border-gray-200 rounded-full focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition duration-300"
                            />
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <SearchIcon className="h-6 w-6"/>
                            </div>
                        </div>
                         <div className="mt-6 flex justify-center md:justify-start items-center space-x-6">
                            <div className="flex items-center space-x-2">
                                <span className="h-4 w-4 rounded-full bg-green-500"></span>
                                <span className="text-gray-600">Points de dépôts</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="h-4 w-4 rounded-full bg-blue-500"></span>
                                <span className="text-gray-600">Centres de recyclage</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative flex justify-center items-center max-w-md mx-auto">
                        <img 
                            src="https://i.imgur.com/G5O1EOm.png"
                            alt="Carte du Sénégal avec points de collecte" 
                            className="w-full h-auto"
                        />
                        {/* Blue points - Centres de recyclage */}
                        <div title="Centre de recyclage - Saint-Louis" className="absolute h-3 w-3 bg-blue-500 rounded-full animate-pulse border-2 border-white shadow-lg" style={{ top: '18%', left: '32%' }}></div>
                        <div title="Centre de recyclage - Tambacounda" className="absolute h-4 w-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" style={{ top: '60%', left: '75%' }}></div>
                        <div title="Centre de recyclage - Ziguinchor" className="absolute h-3 w-3 bg-blue-500 rounded-full border-2 border-white shadow-lg" style={{ top: '83%', left: '40%' }}></div>

                        {/* Green points - Points de dépôts */}
                        <div title="Point de dépôt - Dakar" className="absolute h-4 w-4 bg-green-500 rounded-full animate-pulse border-2 border-white shadow-lg" style={{ top: '48%', left: '12%' }}></div>
                        <div title="Point de dépôt - Kaolack" className="absolute h-3 w-3 bg-green-500 rounded-full border-2 border-white shadow-lg" style={{ top: '65%', left: '42%' }}></div>
                        <div title="Point de dépôt - Matam" className="absolute h-4 w-4 bg-green-500 rounded-full border-2 border-white shadow-lg" style={{ top: '40%', left: '80%' }}></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MapSection;
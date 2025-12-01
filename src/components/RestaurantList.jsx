import React from 'react';

const RestaurantList = ({ restaurants, loading }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse bg-jade-50 rounded-2xl h-28 border border-jade-100"></div>
        ))}
      </div>
    );
  }

  if (!restaurants || restaurants.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="w-20 h-20 text-jade-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <p className="text-jade-500/70">Không tìm thấy nhà hàng</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {restaurants.map((restaurant, index) => (
        <div 
          key={restaurant.id}
          className="bg-white border border-wood-200 rounded-2xl p-5 hover:shadow-soft transition-all duration-300 hover:border-jade-300 group"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center mb-3">
                <span className="flex-shrink-0 w-7 h-7 bg-jade-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {index + 1}
                </span>
                <h4 className="font-bold text-jade-800 truncate group-hover:text-jade-600 transition-colors text-base">
                  {restaurant.name}
                </h4>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-start text-sm text-jade-600/70">
                  <svg className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="line-clamp-2">{restaurant.address}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-wood-500 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-semibold text-jade-800">{restaurant.rating}</span>
                  </div>

                  <div className="flex items-center text-sm text-jade-600/70">
                    <svg className="w-4 h-4 mr-1.5 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <span>{restaurant.distance}</span>
                  </div>

                  {restaurant.phone && (
                    <div className="flex items-center text-sm text-jade-600/70">
                      <svg className="w-4 h-4 mr-1.5 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-xs">{restaurant.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button 
              onClick={() => {
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`;
                window.open(mapsUrl, '_blank');
              }}
              className="flex-shrink-0 bg-jade-50 hover:bg-jade-100 text-jade-600 p-3 rounded-2xl transition-all duration-300 hover:scale-110"
              title="Xem trên bản đồ"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RestaurantList;

// Trip Planner Web Demo
const app = {
    currentStep: 0,
    wizardData: {
        destination: '',
        hotelAddress: '',
        departureDate: '',
        returnDate: '',
        tripType: null,
        luggageType: null,
        activityPreferences: [],
        distancePreference: null
    },
    tripData: null,

    init() {
        this.loadFromStorage();
        this.render();
    },

    loadFromStorage() {
        const saved = localStorage.getItem('tripData');
        if (saved) {
            this.tripData = JSON.parse(saved);
        }
    },

    saveToStorage() {
        localStorage.setItem('tripData', JSON.stringify(this.tripData));
    },

    render() {
        const appDiv = document.getElementById('app');
        if (this.tripData) {
            appDiv.innerHTML = this.renderResults();
            this.attachResultsListeners();
        } else {
            appDiv.innerHTML = this.renderWizard();
            this.attachWizardListeners();
        }
    },

    renderWizard() {
        const steps = ['Destination', 'Hotel', 'Dates', 'Trip Type', 'Luggage', 'Preferences', 'Distance'];
        const progress = ((this.currentStep + 1) / steps.length) * 100;

        return `
            <div class="min-h-screen bg-white">
                <div class="px-6 pt-12 pb-4">
                    <h1 class="text-2xl font-bold text-gray-800 mb-2">Trip Planner</h1>
                    <p class="text-sm text-gray-600 mb-4">Step ${this.currentStep + 1} of ${steps.length}: ${steps[this.currentStep]}</p>
                    <div class="flex gap-1">
                        ${steps.map((_, i) => `
                            <div class="flex-1 h-1 rounded ${i <= this.currentStep ? 'bg-blue-500' : 'bg-gray-200'}"></div>
                        `).join('')}
                    </div>
                </div>
                <div class="px-6 py-8">
                    ${this.renderStep()}
                </div>
            </div>
        `;
    },

    renderStep() {
        switch(this.currentStep) {
            case 0: return this.renderDestinationStep();
            case 1: return this.renderHotelStep();
            case 2: return this.renderDatesStep();
            case 3: return this.renderTripTypeStep();
            case 4: return this.renderLuggageStep();
            case 5: return this.renderPreferencesStep();
            case 6: return this.renderDistanceStep();
            default: return '';
        }
    },

    renderDestinationStep() {
        return `
            <div class="flex flex-col justify-between min-h-[500px]">
                <div>
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">Where are you going?</h2>
                    <p class="text-gray-600 mb-6">Enter your destination city</p>
                    <input type="text" id="destination" 
                           class="w-full border border-gray-300 rounded-lg px-4 py-3 text-base"
                           placeholder="e.g., Seattle, San Francisco, Chicago, New York"
                           value="${this.wizardData.destination}">
                </div>
                <button onclick="app.nextStep()" 
                        class="w-full py-4 rounded-lg bg-blue-500 text-white font-semibold text-lg">
                    Next
                </button>
            </div>
        `;
    },

    renderHotelStep() {
        return `
            <div class="flex flex-col justify-between min-h-[500px]">
                <div>
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">Where are you staying?</h2>
                    <p class="text-gray-600 mb-6">Enter your hotel address</p>
                    <textarea id="hotelAddress" 
                              class="w-full border border-gray-300 rounded-lg px-4 py-3 text-base"
                              placeholder="Hotel address"
                              rows="3">${this.wizardData.hotelAddress}</textarea>
                </div>
                <div class="flex gap-3">
                    <button onclick="app.prevStep()" 
                            class="flex-1 py-4 rounded-lg bg-gray-200 text-gray-800 font-semibold text-lg">
                        Back
                    </button>
                    <button onclick="app.nextStep()" 
                            class="flex-1 py-4 rounded-lg bg-blue-500 text-white font-semibold text-lg">
                        Next
                    </button>
                </div>
            </div>
        `;
    },

    renderDatesStep() {
        return `
            <div class="flex flex-col justify-between min-h-[500px]">
                <div>
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">When are you traveling?</h2>
                    <p class="text-gray-600 mb-6">Select your travel dates</p>
                    <label class="text-sm font-medium text-gray-700 mb-2 block">Departure Date</label>
                    <input type="date" id="departureDate" 
                           class="w-full border border-gray-300 rounded-lg px-4 py-3 text-base mb-4"
                           value="${this.wizardData.departureDate}">
                    <label class="text-sm font-medium text-gray-700 mb-2 block">Return Date</label>
                    <input type="date" id="returnDate" 
                           class="w-full border border-gray-300 rounded-lg px-4 py-3 text-base"
                           value="${this.wizardData.returnDate}">
                </div>
                <div class="flex gap-3">
                    <button onclick="app.prevStep()" 
                            class="flex-1 py-4 rounded-lg bg-gray-200 text-gray-800 font-semibold text-lg">
                        Back
                    </button>
                    <button onclick="app.nextStep()" 
                            class="flex-1 py-4 rounded-lg bg-blue-500 text-white font-semibold text-lg">
                        Next
                    </button>
                </div>
            </div>
        `;
    },

    renderTripTypeStep() {
        const options = ['Business', 'Group Leisure', 'Family Leisure', 'Alone Leisure'];
        return `
            <div class="flex flex-col justify-between min-h-[500px]">
                <div>
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">What type of trip is this?</h2>
                    <p class="text-gray-600 mb-6">Select your trip type</p>
                    ${options.map(opt => `
                        <div class="border rounded-lg px-4 py-4 mb-3 cursor-pointer ${this.wizardData.tripType === opt ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}"
                             onclick="app.selectTripType('${opt}')">
                            <p class="text-base ${this.wizardData.tripType === opt ? 'text-blue-700 font-semibold' : 'text-gray-800'}">${opt}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="flex gap-3">
                    <button onclick="app.prevStep()" 
                            class="flex-1 py-4 rounded-lg bg-gray-200 text-gray-800 font-semibold text-lg">
                        Back
                    </button>
                    <button onclick="app.nextStep()" 
                            class="flex-1 py-4 rounded-lg bg-blue-500 text-white font-semibold text-lg">
                        Next
                    </button>
                </div>
            </div>
        `;
    },

    renderLuggageStep() {
        const options = [
            { type: 'Carry-on', desc: 'Limited packing space' },
            { type: 'Checked', desc: 'More packing space' }
        ];
        return `
            <div class="flex flex-col justify-between min-h-[500px]">
                <div>
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">What luggage are you bringing?</h2>
                    <p class="text-gray-600 mb-6">Select your luggage type</p>
                    ${options.map(opt => `
                        <div class="border rounded-lg px-4 py-4 mb-3 cursor-pointer ${this.wizardData.luggageType === opt.type ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}"
                             onclick="app.selectLuggageType('${opt.type}')">
                            <p class="text-base font-medium ${this.wizardData.luggageType === opt.type ? 'text-blue-700' : 'text-gray-800'}">${opt.type}</p>
                            <p class="text-sm text-gray-600 mt-1">${opt.desc}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="flex gap-3">
                    <button onclick="app.prevStep()" 
                            class="flex-1 py-4 rounded-lg bg-gray-200 text-gray-800 font-semibold text-lg">
                        Back
                    </button>
                    <button onclick="app.nextStep()" 
                            class="flex-1 py-4 rounded-lg bg-blue-500 text-white font-semibold text-lg">
                        Next
                    </button>
                </div>
            </div>
        `;
    },

    renderPreferencesStep() {
        const options = ['Dining', 'Museums/Culture', 'Outdoor Activities', 'Shopping', 'Nightlife', 'Family-Friendly'];
        return `
            <div class="flex flex-col justify-between min-h-[500px]">
                <div>
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">What are you interested in?</h2>
                    <p class="text-gray-600 mb-6">Select all that apply</p>
                    ${options.map(opt => `
                        <div class="border rounded-lg px-4 py-4 mb-3 cursor-pointer ${this.wizardData.activityPreferences.includes(opt) ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}"
                             onclick="app.togglePreference('${opt}')">
                            <p class="text-base ${this.wizardData.activityPreferences.includes(opt) ? 'text-blue-700 font-semibold' : 'text-gray-800'}">${opt}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="flex gap-3">
                    <button onclick="app.prevStep()" 
                            class="flex-1 py-4 rounded-lg bg-gray-200 text-gray-800 font-semibold text-lg">
                        Back
                    </button>
                    <button onclick="app.nextStep()" 
                            class="flex-1 py-4 rounded-lg bg-blue-500 text-white font-semibold text-lg">
                        Next
                    </button>
                </div>
            </div>
        `;
    },

    renderDistanceStep() {
        const options = [
            { type: 'Walking', desc: 'Within 20 minutes walking distance' },
            { type: 'Driving', desc: 'Willing to drive to activities' }
        ];
        return `
            <div class="flex flex-col justify-between min-h-[500px]">
                <div>
                    <h2 class="text-xl font-semibold text-gray-800 mb-2">How far will you travel?</h2>
                    <p class="text-gray-600 mb-6">Select your preferred distance</p>
                    ${options.map(opt => `
                        <div class="border rounded-lg px-4 py-4 mb-3 cursor-pointer ${this.wizardData.distancePreference === opt.type ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}"
                             onclick="app.selectDistancePreference('${opt.type}')">
                            <p class="text-base font-medium ${this.wizardData.distancePreference === opt.type ? 'text-blue-700' : 'text-gray-800'}">${opt.type}</p>
                            <p class="text-sm text-gray-600 mt-1">${opt.desc}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="flex gap-3">
                    <button onclick="app.prevStep()" 
                            class="flex-1 py-4 rounded-lg bg-gray-200 text-gray-800 font-semibold text-lg">
                        Back
                    </button>
                    <button onclick="app.completeWizard()" 
                            class="flex-1 py-4 rounded-lg bg-blue-500 text-white font-semibold text-lg">
                        Complete
                    </button>
                </div>
            </div>
        `;
    },

    renderResults() {
        return `
            <div class="min-h-screen bg-white">
                <div class="px-6 pt-12 pb-4 bg-blue-500">
                    <h1 class="text-2xl font-bold text-white mb-1">${this.tripData.destination}</h1>
                    <p class="text-blue-100">${this.tripData.departureDate} - ${this.tripData.returnDate}</p>
                </div>
                
                ${this.renderWeather()}
                
                <div class="flex border-b border-gray-200">
                    <button class="flex-1 py-4 ${this.tripData.activeTab === 'packing' ? 'border-b-2 border-blue-500' : ''}"
                            onclick="app.switchTab('packing')">
                        <span class="font-semibold ${this.tripData.activeTab === 'packing' ? 'text-blue-500' : 'text-gray-600'}">Packing List</span>
                    </button>
                    <button class="flex-1 py-4 ${this.tripData.activeTab === 'recommendations' ? 'border-b-2 border-blue-500' : ''}"
                            onclick="app.switchTab('recommendations')">
                        <span class="font-semibold ${this.tripData.activeTab === 'recommendations' ? 'text-blue-500' : 'text-gray-600'}">Recommendations</span>
                    </button>
                </div>
                
                <div class="p-6">
                    ${this.tripData.activeTab === 'packing' ? this.renderPackingList() : this.renderRecommendations()}
                </div>
                
                <div class="px-6 pb-6">
                    <button onclick="app.startOver()" 
                            class="w-full py-3 rounded-lg bg-gray-200 text-gray-800 font-semibold">
                        Start New Trip
                    </button>
                </div>
            </div>
        `;
    },

    renderWeather() {
        return `
            <div class="bg-blue-50 px-6 py-4">
                <p class="text-sm font-semibold text-gray-700 mb-3">Weather Forecast</p>
                <div class="flex gap-3 overflow-x-auto">
                    ${this.tripData.weather.map(day => `
                        <div class="bg-white rounded-lg p-4 min-w-[120px]">
                            <p class="text-xs text-gray-600 mb-1">${day.date}</p>
                            <p class="text-2xl font-bold text-gray-800 mb-1">${day.high}°</p>
                            <p class="text-sm text-gray-600 mb-2">Low: ${day.low}°</p>
                            <p class="text-sm text-gray-700 font-medium">${day.conditions}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderPackingList() {
        return `
            ${this.tripData.packingList.map(category => `
                <div class="mb-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-3">${category.name}</h3>
                    ${category.items.map(item => `
                        <div class="flex items-center justify-between py-3 border-b border-gray-100">
                            <div class="flex items-center flex-1">
                                <div class="w-6 h-6 rounded border-2 mr-3 flex items-center justify-center cursor-pointer
                                            ${item.checked ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}"
                                     onclick="app.toggleItem('${category.name}', '${item.id}')">
                                    ${item.checked ? '<span class="text-white font-bold text-sm">✓</span>' : ''}
                                </div>
                                <div class="flex-1">
                                    <p class="text-base ${item.checked ? 'line-through text-gray-400' : 'text-gray-800'}">
                                        ${item.name} ${item.quantity > 1 ? `(${item.quantity})` : ''}
                                    </p>
                                    ${item.reason ? `<p class="text-xs text-gray-500 mt-1">${item.reason}</p>` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        `;
    },

    renderRecommendations() {
        if (this.tripData.recommendations.length === 0) {
            return '<p class="text-center text-gray-600">No recommendations found for your preferences.</p>';
        }
        return `
            <h3 class="text-lg font-bold text-gray-800 mb-4">Top Recommendations Near Your Hotel</h3>
            ${this.tripData.recommendations.map(rec => `
                <div class="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm">
                    <div class="flex justify-between items-start mb-2">
                        <h4 class="text-lg font-semibold text-gray-800 flex-1">${rec.name}</h4>
                        <div class="bg-blue-100 px-2 py-1 rounded">
                            <span class="text-xs font-semibold text-blue-700">⭐ ${rec.rating}</span>
                        </div>
                    </div>
                    <div class="flex items-center mb-2">
                        <span class="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded mr-2">${rec.type}</span>
                        <span class="text-sm text-gray-600">📍 ${rec.distance} min</span>
                    </div>
                    <p class="text-sm text-gray-700 mb-2">${rec.description}</p>
                    <p class="text-xs text-gray-500">${rec.address}</p>
                </div>
            `).join('')}
        `;
    },

    attachWizardListeners() {
        // Input listeners are handled inline
    },

    attachResultsListeners() {
        // Click listeners are handled inline
    },

    nextStep() {
        this.captureStepData();
        if (this.currentStep < 6) {
            this.currentStep++;
            this.render();
        }
    },

    prevStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.render();
        }
    },

    captureStepData() {
        switch(this.currentStep) {
            case 0:
                this.wizardData.destination = document.getElementById('destination').value;
                break;
            case 1:
                this.wizardData.hotelAddress = document.getElementById('hotelAddress').value;
                break;
            case 2:
                this.wizardData.departureDate = document.getElementById('departureDate').value;
                this.wizardData.returnDate = document.getElementById('returnDate').value;
                break;
        }
    },

    selectTripType(type) {
        this.wizardData.tripType = type;
        this.render();
    },

    selectLuggageType(type) {
        this.wizardData.luggageType = type;
        this.render();
    },

    togglePreference(pref) {
        const index = this.wizardData.activityPreferences.indexOf(pref);
        if (index > -1) {
            this.wizardData.activityPreferences.splice(index, 1);
        } else {
            this.wizardData.activityPreferences.push(pref);
        }
        this.render();
    },

    selectDistancePreference(type) {
        this.wizardData.distancePreference = type;
        this.render();
    },

    completeWizard() {
        this.captureStepData();
        this.generateTripData();
        this.saveToStorage();
        this.render();
    },

    generateTripData() {
        // Generate mock trip data
        this.tripData = {
            ...this.wizardData,
            activeTab: 'packing',
            weather: this.generateWeather(),
            packingList: this.generatePackingList(),
            recommendations: this.generateRecommendations()
        };
    },

    generateWeather() {
        const start = new Date(this.wizardData.departureDate);
        const end = new Date(this.wizardData.returnDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        const weather = [];
        
        for (let i = 0; i < days; i++) {
            const date = new Date(start);
            date.setDate(date.getDate() + i);
            weather.push({
                date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
                high: Math.floor(Math.random() * 20) + 60,
                low: Math.floor(Math.random() * 15) + 45,
                conditions: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)]
            });
        }
        return weather;
    },

    generatePackingList() {
        const categories = [
            {
                name: 'Clothing',
                items: [
                    { id: '1', name: 'T-shirts', quantity: 3, checked: false },
                    { id: '2', name: 'Pants', quantity: 2, checked: false },
                    { id: '3', name: 'Underwear', quantity: 4, checked: false },
                    { id: '4', name: 'Socks', quantity: 4, checked: false },
                    ...(this.wizardData.tripType === 'Business' ? [
                        { id: '5', name: 'Business suit', quantity: 1, checked: false, reason: 'Business trip' }
                    ] : [])
                ]
            },
            {
                name: 'Toiletries',
                items: [
                    { id: '6', name: 'Toothbrush', quantity: 1, checked: false },
                    { id: '7', name: 'Toothpaste', quantity: 1, checked: false },
                    { id: '8', name: 'Deodorant', quantity: 1, checked: false }
                ]
            },
            {
                name: 'Electronics',
                items: [
                    { id: '9', name: 'Phone charger', quantity: 1, checked: false },
                    { id: '10', name: 'Power bank', quantity: 1, checked: false },
                    ...(this.wizardData.tripType === 'Business' ? [
                        { id: '11', name: 'Laptop', quantity: 1, checked: false, reason: 'Business trip' }
                    ] : [])
                ]
            },
            {
                name: 'Documents',
                items: [
                    { id: '12', name: 'Passport/ID', quantity: 1, checked: false },
                    { id: '13', name: 'Travel tickets', quantity: 1, checked: false }
                ]
            },
            {
                name: 'Medications',
                items: [
                    { id: '14', name: 'Pain reliever', quantity: 1, checked: false }
                ]
            },
            {
                name: 'Accessories',
                items: [
                    { id: '15', name: 'Sunglasses', quantity: 1, checked: false },
                    { id: '16', name: 'Hat', quantity: 1, checked: false }
                ]
            }
        ];
        
        return categories;
    },

    generateRecommendations() {
        const mockData = {
            'Seattle': [
                { name: 'Pike Place Chowder', type: 'Dining', address: '1530 Post Alley', distance: 5, rating: 4.8, description: 'Award-winning clam chowder' },
                { name: 'Space Needle', type: 'Outdoor Activities', address: '400 Broad St', distance: 10, rating: 4.5, description: 'Iconic observation tower' },
                { name: 'Museum of Pop Culture', type: 'Museums/Culture', address: '325 5th Ave N', distance: 12, rating: 4.6, description: 'Contemporary culture museum' }
            ],
            'San Francisco': [
                { name: 'Tartine Bakery', type: 'Dining', address: '600 Guerrero St', distance: 8, rating: 4.7, description: 'Artisan bakery and cafe' },
                { name: 'Golden Gate Bridge', type: 'Outdoor Activities', address: 'Golden Gate Bridge', distance: 25, rating: 4.9, description: 'Iconic suspension bridge' },
                { name: 'SFMOMA', type: 'Museums/Culture', address: '151 3rd St', distance: 5, rating: 4.6, description: 'Modern art museum' }
            ],
            'Chicago': [
                { name: 'Lou Malnati\'s', type: 'Dining', address: '439 N Wells St', distance: 6, rating: 4.7, description: 'Deep dish pizza' },
                { name: 'Millennium Park', type: 'Outdoor Activities', address: '201 E Randolph St', distance: 4, rating: 4.8, description: 'Cloud Gate sculpture' },
                { name: 'Art Institute of Chicago', type: 'Museums/Culture', address: '111 S Michigan Ave', distance: 5, rating: 4.9, description: 'World-class art museum' }
            ],
            'New York': [
                { name: 'Katz\'s Delicatessen', type: 'Dining', address: '205 E Houston St', distance: 7, rating: 4.6, description: 'Classic NYC deli' },
                { name: 'Central Park', type: 'Outdoor Activities', address: 'Central Park', distance: 10, rating: 4.9, description: 'Urban park oasis' },
                { name: 'Metropolitan Museum', type: 'Museums/Culture', address: '1000 5th Ave', distance: 12, rating: 4.8, description: 'World-renowned art museum' }
            ]
        };

        const cityRecs = mockData[this.wizardData.destination] || [];
        const maxDistance = this.wizardData.distancePreference === 'Walking' ? 20 : 30;
        
        return cityRecs
            .filter(rec => rec.distance <= maxDistance)
            .filter(rec => this.wizardData.activityPreferences.includes(rec.type))
            .slice(0, 5);
    },

    switchTab(tab) {
        this.tripData.activeTab = tab;
        this.render();
    },

    toggleItem(categoryName, itemId) {
        const category = this.tripData.packingList.find(c => c.name === categoryName);
        if (category) {
            const item = category.items.find(i => i.id === itemId);
            if (item) {
                item.checked = !item.checked;
                this.saveToStorage();
                this.render();
            }
        }
    },

    startOver() {
        localStorage.removeItem('tripData');
        this.tripData = null;
        this.currentStep = 0;
        this.wizardData = {
            destination: '',
            hotelAddress: '',
            departureDate: '',
            returnDate: '',
            tripType: null,
            luggageType: null,
            activityPreferences: [],
            distancePreference: null
        };
        this.render();
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

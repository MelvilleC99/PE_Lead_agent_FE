'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, Home, Building2, Coins, X, Check, ChevronDown, Loader2 } from 'lucide-react';
import { Filters, CanvasDeed } from './_components/types';
import { 
  getSuburbs, 
  getAgent, 
  getAgentPurchases, 
  searchCanvasDeeds, 
  purchaseDeeds 
} from './_components/firebase-service';

// Hardcoded agent ID for now (will come from auth later)
const AGENT_ID = 'agent_001';

export default function CanvassingPage() {
  // State
  const [credits, setCredits] = useState<number>(0);
  const [suburbs, setSuburbs] = useState<{ name: string; city: string }[]>([]);
  const [purchasedDeedIds, setPurchasedDeedIds] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<CanvasDeed[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Loading states
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);
  
  // UI states
  const [hasSearched, setHasSearched] = useState(false);
  const [showSuburbPicker, setShowSuburbPicker] = useState(false);
  const [showConfirmPurchase, setShowConfirmPurchase] = useState(false);
  
  const [filters, setFilters] = useState<Filters>({
    searchMode: 'suburb',
    addressQuery: '',
    selectedSuburbs: [],
    propertyType: 'all',
    lastSoldPeriod: 'all',
    ownerAgeMin: null,
    ownerAgeMax: null,
  });

  // Load initial data
  useEffect(() => {
    async function loadInitialData() {
      try {
        setIsLoadingInitial(true);
        
        // Load agent data
        const agent = await getAgent(AGENT_ID);
        if (agent) {
          setCredits(agent.credits);
        }
        
        // Load suburbs
        const suburbList = await getSuburbs();
        setSuburbs(suburbList);
        
        // Load agent's recent purchases (to exclude from results)
        const purchases = await getAgentPurchases(AGENT_ID);
        setPurchasedDeedIds(purchases);
        
      } catch (error) {
        console.error('Failed to load initial data:', error);
      } finally {
        setIsLoadingInitial(false);
      }
    }
    
    loadInitialData();
  }, []);

  const hasSearchCriteria = filters.searchMode === 'address' 
    ? filters.addressQuery.length > 0 
    : filters.selectedSuburbs.length > 0;

  const handleSearch = async () => {
    if (!hasSearchCriteria) return;
    
    try {
      setIsSearching(true);
      setHasSearched(true);
      
      const results = await searchCanvasDeeds(filters, purchasedDeedIds);
      setSearchResults(results);
      setSelectedIds([]);
      
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handlePurchase = () => {
    if (selectedIds.length > credits) {
      alert('Not enough credits!');
      return;
    }
    setShowConfirmPurchase(true);
  };

  const confirmPurchase = async () => {
    try {
      setIsPurchasing(true);
      
      const deedsToPurchase = searchResults.filter(d => selectedIds.includes(d.id));
      const result = await purchaseDeeds(AGENT_ID, deedsToPurchase);
      
      if (result.success) {
        // Update credits
        setCredits(prev => prev - selectedIds.length);
        
        // Add purchased deeds to exclusion list
        setPurchasedDeedIds(prev => [...prev, ...selectedIds]);
        
        // Remove purchased deeds from results
        setSearchResults(prev => prev.filter(d => !selectedIds.includes(d.id)));
        
        setSelectedIds([]);
        setShowConfirmPurchase(false);
        
        alert(`Successfully purchased ${deedsToPurchase.length} leads! They have been added to your Contacts.`);
      } else {
        alert(result.error || 'Purchase failed');
      }
      
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setIsPurchasing(false);
    }
  };

  const formatPrice = (price: number) => {
    if (price >= 1000000) return `R${(price / 1000000).toFixed(1)}M`;
    return `R${(price / 1000).toFixed(0)}K`;
  };

  const getYearsSinceSold = (date: Date) => {
    const now = new Date();
    return Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24 * 365));
  };

  const getPropertyIcon = (type: string) => {
    switch (type) {
      case 'house': return Home;
      case 'apartment': return Building2;
      default: return Home;
    }
  };

  const clearSearch = () => {
    setFilters(f => ({
      ...f,
      addressQuery: '',
      selectedSuburbs: [],
      propertyType: 'all',
      lastSoldPeriod: 'all',
      ownerAgeMin: null,
      ownerAgeMax: null,
    }));
    setHasSearched(false);
    setSearchResults([]);
    setSelectedIds([]);
  };

  // Group suburbs by city
  const suburbsByCity = suburbs.reduce((acc, s) => {
    if (!acc[s.city]) acc[s.city] = [];
    acc[s.city].push(s.name);
    return acc;
  }, {} as Record<string, string[]>);

  // Loading screen
  if (isLoadingInitial) {
    return (
      <div className="flex flex-col h-full bg-background items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Credits Row */}
      <div className="px-4 py-2 border-b border-border bg-card flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Find property owner data</p>
        <div className="flex items-center gap-1.5 bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full">
          <Coins size={16} />
          <span className="font-semibold">{credits}</span>
          <span className="text-xs">credits</span>
        </div>
      </div>

      {/* Search Mode Toggle */}
      <div className="px-4 pt-3">
        <div className="flex bg-muted rounded-lg p-1">
          <button
            onClick={() => { 
              setFilters(f => ({ ...f, searchMode: 'address', selectedSuburbs: [] }));
              setHasSearched(false);
              setSearchResults([]);
            }}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
              filters.searchMode === 'address' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
            }`}
          >
            By Address
          </button>
          <button
            onClick={() => { 
              setFilters(f => ({ ...f, searchMode: 'suburb', addressQuery: '' }));
              setHasSearched(false);
              setSearchResults([]);
            }}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
              filters.searchMode === 'suburb' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
            }`}
          >
            By Suburb
          </button>
        </div>
      </div>

      {/* Search/Filter Section */}
      <div className="px-4 py-3 space-y-3 border-b border-border bg-card">
        {filters.searchMode === 'address' ? (
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="Enter address..."
                value={filters.addressQuery}
                onChange={(e) => {
                  setFilters(f => ({ ...f, addressQuery: e.target.value }));
                  if (hasSearched) {
                    setHasSearched(false);
                    setSearchResults([]);
                  }
                }}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={!filters.addressQuery || isSearching}
              className="px-5 py-3 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50 flex items-center gap-2"
            >
              {isSearching && <Loader2 size={16} className="animate-spin" />}
              Search
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => setShowSuburbPicker(true)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-muted text-left"
            >
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-muted-foreground" />
                {filters.selectedSuburbs.length === 0 ? (
                  <span className="text-muted-foreground">Select suburbs...</span>
                ) : (
                  <span className="font-medium">{filters.selectedSuburbs.length} suburb{filters.selectedSuburbs.length > 1 ? 's' : ''}</span>
                )}
              </div>
              <ChevronDown size={18} className="text-muted-foreground" />
            </button>

            {filters.selectedSuburbs.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {filters.selectedSuburbs.map(suburb => (
                  <span key={suburb} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {suburb}
                    <button 
                      onClick={() => {
                        setFilters(f => ({ ...f, selectedSuburbs: f.selectedSuburbs.filter(s => s !== suburb) }));
                        if (hasSearched) {
                          setHasSearched(false);
                          setSearchResults([]);
                        }
                      }} 
                      className="hover:bg-primary/20 rounded-full p-0.5"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-3 pt-2">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Property Type</p>
                <div className="flex gap-2">
                  {['all', 'house', 'apartment', 'townhouse'].map(type => (
                    <button
                      key={type}
                      onClick={() => setFilters(f => ({ ...f, propertyType: type as any }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                        filters.propertyType === type ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {type === 'all' ? 'All' : type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">Last Sold</p>
                <div className="flex gap-2 flex-wrap">
                  {[
                    { value: 'all', label: 'Any' },
                    { value: '2', label: '<2y' },
                    { value: '5', label: '2-5y' },
                    { value: '10', label: '5-10y' },
                    { value: '10+', label: '10y+' },
                  ].map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setFilters(f => ({ ...f, lastSoldPeriod: opt.value as any }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        filters.lastSoldPeriod === opt.value ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">Owner Age</p>
                <div className="flex gap-2 flex-wrap">
                  {[
                    { min: null, max: null, label: 'Any' },
                    { min: 18, max: 35, label: '18-35' },
                    { min: 36, max: 50, label: '36-50' },
                    { min: 51, max: 65, label: '51-65' },
                    { min: 65, max: null, label: '65+' },
                  ].map(preset => {
                    const isActive = filters.ownerAgeMin === preset.min && filters.ownerAgeMax === preset.max;
                    return (
                      <button
                        key={preset.label}
                        onClick={() => setFilters(f => ({ ...f, ownerAgeMin: preset.min, ownerAgeMax: preset.max }))}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={handleSearch}
              disabled={filters.selectedSuburbs.length === 0 || isSearching}
              className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              {isSearching && <Loader2 size={16} className="animate-spin" />}
              Search Properties
            </button>
          </>
        )}
      </div>

      {/* Results Header */}
      {hasSearched && !isSearching && (
        <div className="px-4 py-2 border-b border-border bg-muted/30 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{searchResults.length} properties found</p>
          <button onClick={clearSearch} className="text-xs text-primary font-medium">Clear</button>
        </div>
      )}

      {/* Results */}
      <div className="flex-1 overflow-y-auto p-4">
        {!hasSearched ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
              <Search size={28} className="text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-1">Search for Properties</h3>
            <p className="text-muted-foreground text-sm">
              {filters.searchMode === 'address' 
                ? 'Enter an address to find owner information'
                : 'Select suburbs and set filters, then search'
              }
            </p>
          </div>
        ) : isSearching ? (
          <div className="flex flex-col items-center justify-center h-48">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Searching...</p>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <p className="text-muted-foreground">No properties found</p>
            <p className="text-sm text-muted-foreground/70">Try different filters</p>
          </div>
        ) : (
          <div className="space-y-2">
            {searchResults.map(deed => {
              const Icon = getPropertyIcon(deed.propertyType);
              const isSelected = selectedIds.includes(deed.id);
              const yearsSinceSold = getYearsSinceSold(deed.lastSoldDate);
              
              return (
                <div
                  key={deed.id}
                  className={`bg-card rounded-xl border p-3 transition-all ${
                    isSelected ? 'border-primary ring-2 ring-primary/20' : 'border-border'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-muted-foreground" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{deed.address}</h3>
                      <p className="text-xs text-muted-foreground">
                        {deed.suburb} • {deed.propertyType} • {yearsSinceSold}y ago • {formatPrice(deed.lastSoldPrice)}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => toggleSelect(deed.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {isSelected ? <Check size={16} /> : <span>+</span>}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Purchase Bar */}
      {selectedIds.length > 0 && (
        <div className="p-4 bg-card border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{selectedIds.length} selected</p>
              <p className="text-xs text-muted-foreground">{selectedIds.length} credits</p>
            </div>
            <button
              onClick={handlePurchase}
              disabled={selectedIds.length > credits}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50"
            >
              Purchase
            </button>
          </div>
        </div>
      )}

      {/* Suburb Picker Modal */}
      {showSuburbPicker && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowSuburbPicker(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-card rounded-t-2xl z-50 max-h-[70vh] flex flex-col">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold">Select Suburbs</h3>
              <button onClick={() => setShowSuburbPicker(false)}><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {Object.entries(suburbsByCity).map(([city, citySuburbs]) => (
                <div key={city} className="mb-4">
                  <h4 className="text-xs font-semibold text-muted-foreground mb-2">{city}</h4>
                  <div className="space-y-1">
                    {citySuburbs.map(suburb => {
                      const isSelected = filters.selectedSuburbs.includes(suburb);
                      return (
                        <button
                          key={suburb}
                          onClick={() => {
                            setFilters(f => ({
                              ...f,
                              selectedSuburbs: isSelected 
                                ? f.selectedSuburbs.filter(s => s !== suburb) 
                                : [...f.selectedSuburbs, suburb]
                            }));
                            if (hasSearched) {
                              setHasSearched(false);
                              setSearchResults([]);
                            }
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                            isSelected ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
                          }`}
                        >
                          <span>{suburb}</span>
                          {isSelected && <Check size={16} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-border">
              <button 
                onClick={() => setShowSuburbPicker(false)} 
                className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold"
              >
                Done ({filters.selectedSuburbs.length})
              </button>
            </div>
          </div>
        </>
      )}

      {/* Confirm Purchase Modal */}
      {showConfirmPurchase && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => !isPurchasing && setShowConfirmPurchase(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-card rounded-t-2xl z-50 p-6">
            <h3 className="text-xl font-semibold mb-2">Confirm Purchase</h3>
            <p className="text-muted-foreground mb-4">
              Purchase <strong>{selectedIds.length} leads</strong> for <strong>{selectedIds.length} credits</strong>?
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Remaining: <strong>{credits - selectedIds.length} credits</strong>
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowConfirmPurchase(false)} 
                disabled={isPurchasing}
                className="flex-1 py-3 bg-muted rounded-xl font-semibold disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={confirmPurchase} 
                disabled={isPurchasing}
                className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isPurchasing && <Loader2 size={16} className="animate-spin" />}
                Confirm
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

unsigned long long powerRecursive(unsigned long long base, unsigned long long exp) {
    if (exp == 0) return 1;         

    unsigned long long half = powerRecursive(base, exp / 2); 
    unsigned long long result = half * half;                 

    if (exp % 2 != 0) {        
        return base * result;       
    }
    
    return result;                   
}
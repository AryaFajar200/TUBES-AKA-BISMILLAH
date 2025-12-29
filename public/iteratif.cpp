unsigned long long powerIterative(unsigned long long base, unsigned long long exp) {
    unsigned long long res = 1; 
    
    while (exp > 0) {           
        if (exp % 2 == 1) {    
            res = res * base; 
        }
        
        base = base * base;     
        exp = exp / 2; 
    }
    
    return res;              
}
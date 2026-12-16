#include <iostream>
using namespace std;

bool isPrime(int n) {
    if (n < 2) {
        return false;
    }

    for (int i = 2; i <= n / i; i++) {
        if (n % i == 0) {
            return false;
        }
    }

    return true;
}

int main() {
    int n;

    cout << "Enter n: ";
    if (!(cin >> n)) {
        cout << "Invalid input.\n";
        return 1;
    }

    int sum = 0;

    for (int i = 2; i <= n; i++) {
        if (isPrime(i)) {
            sum += i;
        }
    }

    cout << "Sum of prime numbers up to " << n << " = " << sum << '\n';

    return 0;
}
// 探测 JSCPP 2.0.9 的语法支持范围，用于确定题库可用语法
// 用法: node tools/probe-jscpp.js <path-to-JSCPP-lib>
const path = require('path');
const J = require(process.argv[2] || '/tmp/jscpp-probe/package/lib/commonjs.js');

const cases = [
  ['hello', `#include <iostream>
using namespace std;
int main(){ cout << "Hello, OJ!" << endl; return 0; }`, ''],
  ['cin_cout', `#include <iostream>
using namespace std;
int main(){ int a,b; cin>>a>>b; cout<<a+b<<endl; return 0; }`, '3 5\n'],
  ['if_else', `#include <iostream>
using namespace std;
int main(){ int n; cin>>n; if(n%2==0) cout<<"even"<<endl; else cout<<"odd"<<endl; return 0; }`, '7\n'],
  ['for_loop', `#include <iostream>
using namespace std;
int main(){ int n,s=0; cin>>n; for(int i=1;i<=n;i++) s+=i; cout<<s<<endl; return 0; }`, '10\n'],
  ['while_loop', `#include <iostream>
using namespace std;
int main(){ int n,s=0; cin>>n; while(n>0){ s+=n%10; n/=10; } cout<<s<<endl; return 0; }`, '1234\n'],
  ['nested_loop', `#include <iostream>
using namespace std;
int main(){ for(int i=1;i<=3;i++){ for(int j=1;j<=i;j++) cout<<j; cout<<endl; } return 0; }`, ''],
  ['array', `#include <iostream>
using namespace std;
int main(){ int a[5]; int n; cin>>n; for(int i=0;i<n;i++) cin>>a[i]; int m=a[0]; for(int i=1;i<n;i++) if(a[i]>m) m=a[i]; cout<<m<<endl; return 0; }`, '5\n3 9 2 7 6\n'],
  ['function', `#include <iostream>
using namespace std;
int add(int x,int y){ return x+y; }
int main(){ int a,b; cin>>a>>b; cout<<add(a,b)<<endl; return 0; }`, '8 9\n'],
  ['double', `#include <iostream>
using namespace std;
int main(){ double a,b; cin>>a>>b; cout<<a/b<<endl; return 0; }`, '7 2\n'],
  ['char', `#include <iostream>
using namespace std;
int main(){ char c; cin>>c; cout<<char(c+1)<<endl; return 0; }`, 'A\n'],
  ['string_class', `#include <iostream>
#include <string>
using namespace std;
int main(){ string s; cin>>s; cout<<s.length()<<endl; return 0; }`, 'hello\n'],
  ['vector', `#include <iostream>
#include <vector>
using namespace std;
int main(){ vector<int> v; v.push_back(3); cout<<v[0]<<endl; return 0; }`, ''],
  ['iomanip', `#include <iostream>
#include <iomanip>
using namespace std;
int main(){ cout<<fixed<<setprecision(2)<<3.14159<<endl; return 0; }`, ''],
  ['cmath', `#include <iostream>
#include <cmath>
using namespace std;
int main(){ cout<<sqrt(16)<<endl; return 0; }`, ''],
  ['cstdio', `#include <cstdio>
int main(){ int a; scanf("%d",&a); printf("%d\\n",a*2); return 0; }`, '6\n'],
  ['bool_logic', `#include <iostream>
using namespace std;
int main(){ int a; cin>>a; if(a>=60 && a<=100) cout<<"pass"<<endl; else cout<<"fail"<<endl; return 0; }`, '75\n'],
  ['switch', `#include <iostream>
using namespace std;
int main(){ int a; cin>>a; switch(a){ case 1: cout<<"one"; break; default: cout<<"other"; } return 0; }`, '1\n'],
  ['global_array', `#include <iostream>
using namespace std;
int a[10];
int main(){ for(int i=0;i<3;i++) a[i]=i*i; cout<<a[2]<<endl; return 0; }`, ''],
  ['string_literal_concat', `#include <iostream>
using namespace std;
int main(){ int n; cin>>n; cout<<"ans="<<n<<endl; return 0; }`, '5\n'],
  ['maxTimeout', `#include <iostream>
using namespace std;
int main(){ int i=0; while(true){ i++; } return 0; }`, ''],
  ['char_var', `#include <iostream>
using namespace std;
int main(){ char c; cin>>c; c=c+1; cout<<c<<endl; return 0; }`, 'A\n'],
  ['c_cast', `#include <iostream>
using namespace std;
int main(){ char c='A'; cout<<(char)(c+1)<<endl; return 0; }`, ''],
  ['do_while', `#include <iostream>
using namespace std;
int main(){ int i=1,s=0; do{ s+=i; i++; }while(i<=5); cout<<s<<endl; return 0; }`, ''],
  ['break_continue', `#include <iostream>
using namespace std;
int main(){ int s=0; for(int i=1;i<=10;i++){ if(i%2==0) continue; if(i>7) break; s+=i; } cout<<s<<endl; return 0; }`, ''],
  ['array_init', `#include <iostream>
using namespace std;
int main(){ int a[5]={2,4,6,8,10}; cout<<a[3]<<endl; return 0; }`, ''],
  ['multi_dim', `#include <iostream>
using namespace std;
int main(){ int a[2][3]={{1,2,3},{4,5,6}}; cout<<a[1][2]<<endl; return 0; }`, ''],
  ['recursion', `#include <iostream>
using namespace std;
int f(int n){ if(n<=1) return 1; return n*f(n-1); }
int main(){ cout<<f(5)<<endl; return 0; }`, ''],
  ['eof_loop', `#include <iostream>
using namespace std;
int main(){ int n,s=0; while(cin>>n){ s+=n; } cout<<s<<endl; return 0; }`, '1\n2\n3\n'],
  ['printf_float', `#include <cstdio>
int main(){ double x=3.14159; printf("%.2f\\n",x); return 0; }`, ''],
  ['modulo', `#include <iostream>
using namespace std;
int main(){ int a,b; cin>>a>>b; cout<<a/b<<" "<<a%b<<endl; return 0; }`, '17 5\n'],
  ['abs_max', `#include <iostream>
#include <cmath>
using namespace std;
int main(){ cout<<abs(-7)<<" "<<max(3,9)<<endl; return 0; }`, ''],
  ['no_main', `#include <iostream>
using namespace std;
int foo(){ return 1; }`, ''],
  ['syntax_error', `#include <iostream>
using namespace std;
int main(){ cout<< <<endl; return 0; }`, ''],
];

for (const [name, code, input] of cases) {
  const out = [];
  const cfg = { stdio: { write: s => out.push(s) }, maxTimeout: 500 };
  try {
    const r = J.run(code, input, cfg);
    console.log(`[OK ] ${name.padEnd(22)} exit=${r} out=${JSON.stringify(out.join('').slice(0, 120))}`);
  } catch (e) {
    console.log(`[ERR] ${name.padEnd(22)} ${String(e.message).split('\n').slice(0, 3).join(' | ').slice(0, 180)}`);
  }
}

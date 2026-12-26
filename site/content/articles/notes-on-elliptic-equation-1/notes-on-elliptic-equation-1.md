---
title: notes-on-elliptic-equation-1
date: 2026-12-26
category: miscellaneous/inbox/unclassified
---

# 偏微分方程讲义（4.1–4.5）：拉普拉斯方程与泊松方程

> **预设读者基础**：对多元微积分（链式法则、分部积分、散度定理、极坐标/球坐标积分）、常微分方程基础以及实分析基础（$L^1/L^2/L^\infty$ 范数、一致收敛、控制收敛定理）有一定了解；可能接触过傅里叶变换、热方程或复分析中的调和函数（不知道也未必影响阅读，文中用到时会写明约定并自洽处理）；尚未系统学过拉普拉斯方程的基本解、格林函数、平均值理论、调和函数正则性以及能量法/最大值原理稳定性估计。
>
> **范围说明**：本讲义完整覆盖课程讲义 4.1–4.5 的全部命题、引理、定理、注记与物理例子，技术细节以 Evans《Partial Differential Equations》(2nd Ed.) 为基准，并修正了原讲义中的多处符号错误、定理方向颠倒与论证缺口。

---

## 预备工具（常用前置集中回顾）

全文固定空间维数 $d \ge 1$，记开球 $B_r(x) := \{y \in \mathbb{R}^d : |y - x| < r\}$，记 $\alpha_d := |B_1(0)| = \frac{\pi^{d/2}}{\Gamma(d/2+1)}$ 为 $\mathbb{R}^d$ 中单位球体积，则半径为 $r$ 的球体积与球面积分别为
$$|B_r(x)| = \alpha_d r^d, \qquad |\partial B_r(x)| = d\alpha_d r^{d-1}.$$
以下是后文反复用到的五条基础工具：

1. **散度定理（Gauss–Green 定理）**：设 $\Omega \subset \mathbb{R}^d$ 为有界 $C^1$ 区域（或分段 $C^1$ 区域），$\nu$ 为 $\partial\Omega$ 上的**向外单位法向量**，$F \in C^1(\overline{\Omega}; \mathbb{R}^d)$，则
   $$\int_\Omega \operatorname{div} F\,dx = \int_{\partial\Omega} F\cdot\nu\,dS.$$
2. **格林第一公式（分部积分）**：对 $u \in C^2(\overline{\Omega}),\ v \in C^1(\overline{\Omega})$，取 $F = v\nabla u$（注意到 $\operatorname{div}(v\nabla u) = \nabla v \cdot \nabla u + v\Delta u$），得
   $$\int_\Omega (-\Delta u)v\,dx = \int_\Omega \nabla u \cdot \nabla v\,dx - \int_{\partial\Omega} \frac{\partial u}{\partial\nu}v\,dS,$$
   其中 $\frac{\partial u}{\partial\nu} := \nabla u \cdot \nu$ 为外法向导数。
3. **格林第二公式**：对 $u, v \in C^2(\overline{\Omega})$，将格林第一公式中的 $u, v$ 互换后相减（交叉项 $\int_\Omega \nabla u\cdot\nabla v\,dx$ 消去），得
   $$\int_\Omega (u\Delta v - v\Delta u)\,dx = \int_{\partial\Omega}\left(u\frac{\partial v}{\partial\nu} - v\frac{\partial u}{\partial\nu}\right)dS.$$
4. **球坐标（余面积）积分公式**：对球上可积函数 $f$，
   $$\int_{B_r(x)} f(y)\,dy = \int_0^r \left(\int_{\partial B_s(x)} f\,dS\right)ds.$$
5. **卷积与带参数 Cauchy–Young 不等式**：
   - 两个函数在 $\mathbb{R}^d$ 上的卷积定义为 $(f * g)(x) := \int_{\mathbb{R}^d} f(x-y)g(y)\,dy = \int_{\mathbb{R}^d} f(y)g(x-y)\,dy$（作代换 $z = x - y$ 即得后一等号）；
   - 对任意实数 $a, b$ 与参数 $\varepsilon > 0$，由 $\bigl(\varepsilon^{-1/2}|a| - \varepsilon^{1/2}|b|\bigr)^2 \ge 0$ 展开即得 $|ab| \le \frac{1}{2\varepsilon}a^2 + \frac{\varepsilon}{2}b^2$。

---

## 整体思路与核心纲领

本部分研究最基本的椭圆型偏微分方程——**拉普拉斯方程（Laplace equation）**与**泊松方程（Poisson equation）**：
$$\Delta u = 0, \qquad -\Delta u = f$$
（其中 $\Delta u := \sum_{i=1}^d \partial_{x_i}^2 u = \operatorname{tr}(\operatorname{Hess} u)$；泊松方程写为带负号的 $-\Delta u = f$，是为了使 $-\Delta$ 成为正算子——从格林第一公式立见 $\int_\Omega (-\Delta u)u\,dx = \int_\Omega |\nabla u|^2\,dx \ge 0$ 当 $u|_{\partial\Omega}=0$——并与后续含零阶项的算子 $Lu = -\Delta u + c(x)u$ 保持一致）。

物理上，拉普拉斯方程刻画处于**平衡态**的扩散量（如稳态温度、化学物质浓度或静电势）：若通量向量满足 $\mathbf{F} = -a\nabla u$（$a>0$，物质从高处流向低处），任意光滑子区域 $V$ 边界上的净通量为零 $\int_{\partial V} \mathbf{F}\cdot\nu\,dS = 0$，由散度定理即得 $\operatorname{div}(\nabla u) = \Delta u = 0$；当区域内存在分布源项（如热源或电荷密度）时，净通量平衡则给出 $-\Delta u = f$。

整个 4.1–4.5 节的所有定理与技术细节，都由下面**四条清晰的主线**自然推演出来。

---

### 纲领一：全空间显式求解——对称性、点源叠加与基本解（§4.1）

**问题**：给定全空间 $\mathbb{R}^d$ 上的源项 $f$（先假设 $f \in C_c^2(\mathbb{R}^d)$），如何显式求出泊松方程 $-\Delta u = f$ 的解？

**核心想法（把线性代数“求逆只需算标准基的响应”搬到连续空间）**：
1. **拉普拉斯算子的三大结构性质**：
   - **线性性**：$-\Delta(\alpha u + \beta v) = \alpha(-\Delta u) + \beta(-\Delta v)$；
   - **平移不变性**：因为 $\Delta$ 是常系数微分算子，若 $u(x)$ 满足 $-\Delta u(x) = f(x)$，则对任意常向量 $y \in \mathbb{R}^d$，平移后的函数 $u_y(x) := u(x - y)$ 满足 $-\Delta_x u_y(x) = f(x - y)$；
   - **旋转不变性**：对任意正交矩阵 $O \in O(d)$（$O^T O = I$），令 $v(x) := u(Ox)$。由链式法则，其黑塞矩阵满足 $\operatorname{Hess} v(x) = O^T (\operatorname{Hess} u)(Ox) O$；因为矩阵的迹在正交相似变换下不变，所以
     $$\Delta v(x) = \operatorname{tr}\bigl(\operatorname{Hess} v(x)\bigr) = \operatorname{tr}\bigl(\operatorname{Hess} u(Ox)\bigr) = (\Delta u)(Ox).$$
     换言之，调和函数旋转后依然调和。

2. **什么叫基本解？为什么一般源项的解恰好是卷积 $\Phi * f$？**
   - 在有限维线性代数里，要求线性方程 $Lu = f$ 的解，只需先求出每个标准基向量 $e_j$ 对应的解 $L u_j = e_j$；然后把任意右端项分解为 $f = \sum_j f_j e_j$，由线性性立刻得到解 $u = \sum_j f_j u_j$。
   - 在连续空间 $\mathbb{R}^d$ 中，“集中在单个点 $y$ 处的标准基”就是 **Dirac $\delta$ 分布** $\delta_y(x) = \delta(x - y)$——形式上它在 $x \ne y$ 处全为 $0$，在 $x = y$ 处具有单位总质量，满足筛选性质 $\int_{\mathbb{R}^d} \varphi(y)\delta(x - y)\,dy = \varphi(x)$。于是任意源项 $f$ 都可以形式地看作空间中每一点 $y$ 处、强度为 $f(y)\,dy$ 的点源的连续叠加：
     $$f(x) = \int_{\mathbb{R}^d} f(y)\,\delta(x - y)\,dy.$$
   - 现在只需先解最简单的单个点源方程——求出原点处单位点源对应的解，称为拉普拉斯算子的**基本解（fundamental solution）** $\Phi(x)$，形式上满足
     $$-\Delta \Phi = \delta_0 \quad (\text{于 }\mathbb{R}^d).$$
     （它的严格数学含义是：$\Phi$ 在 $\mathbb{R}^d \setminus \{0\}$ 上光滑调和 $\Delta\Phi = 0$，且围绕原点的任意球面上的负外法向通量恒为 $1$，即 $-\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS = 1$——因为形式上对球 $B_r(0)$ 积分并套散度定理就是 $1 = \int_{B_r(0)}\delta_0 = \int_{B_r(0)}(-\Delta\Phi) = -\int_{\partial B_r(0)}\frac{\partial\Phi}{\partial\nu}\,dS$。）
   - 一旦求出 $\Phi(x)$：
     - 由**平移不变性**，点 $y$ 处单位点源 $\delta(x - y)$ 对应的解自动就是平移后的 $\Phi(x - y)$，满足 $-\Delta_x \Phi(x - y) = \delta(x - y)$；
     - 由**线性叠加原理**，把 $f(x) = \int_{\mathbb{R}^d} f(y)\,\delta(x - y)\,dy$ 中每个点源 $\delta(x - y)$ 替换成它对应的响应 $\Phi(x - y)$，立刻得到全空间泊松方程的候选解：
       $$u(x) = \int_{\mathbb{R}^d} \Phi(x - y) f(y)\,dy = (\Phi * f)(x).$$
       **这就是为什么卷积 $(\Phi * f)(x)$ 本质上就是“用点源响应做线性叠加”**。

3. **怎么把基本解 $\Phi$ 显式算出来？（两条路线）**
   - **球对称 ODE 路线（全维数 $d \ge 1$ 统一适用）**：点源 $\delta_0$ 绕原点旋转不变，结合旋转不变性，自然寻找径向函数 $\Phi(x) = v(r)$（$r = |x|$）。直接求二阶偏导把 $\Delta u = 0$ 降成一维常微分方程 $v''(r) + \frac{d-1}{r}v'(r) = 0$，两边乘 $r^{d-1}$ 写成 $(r^{d-1}v')' = 0$，一次积分得 $v'(r) = a r^{1-d}$，再用通量归一化 $-\int_{\partial B_r} v'(r)\,dS = 1$ 确定 $a = -\frac{1}{d\alpha_d}$。这样就一步锁死了全维数的基本解（$d=1$ 线性 $-\frac{1}{2}|x|$，$d=2$ 对数 $-\frac{1}{2\pi}\log|x|$，$d\ge 3$ 幂次 $\frac{1}{d(d-2)\alpha_d}|x|^{2-d}$），以及全维数统一的梯度公式 $\nabla\Phi(x) = -\frac{1}{d\alpha_d}\frac{x}{|x|^d}$。
   - **傅里叶变换路线（$d \ge 3$ 的启发）**：对 $-\Delta\Phi = \delta_0$ 形式取傅里叶变换得 $\widehat{\Phi}(\xi) = \frac{1}{4\pi^2|\xi|^2}$；虽然逆积分仅在 $d \ge 3$ 时在原点附近局部可积，但从这个积分的旋转不变性与缩放变换 $\Phi(\lambda x) = \lambda^{2-d}\Phi(x)$ 直接就能看出 $\Phi(x) = c_d |x|^{2-d}$。

4. **严格验证 $-\Delta(\Phi * f) = f$ 的核心技术（为什么不能直接把 $\Delta_x$ 移进积分号）**：
   - 虽然 $x \ne y$ 时 $\Delta_x \Phi(x-y) = 0$，但 $|\nabla\Phi(z)| \sim |z|^{1-d}$、$|D^2\Phi(z)| \sim |z|^{-d}$ 在奇点 $z = 0$ 处**不可积**，直接对 $\Phi(x-y)$ 求二阶导进积分号不仅无意义，还会错误地算出 $0$。
   - **标准两步处理**：第一步，用卷积换元写成 $u(x) = \int_{\mathbb{R}^d} \Phi(y) f(x-y)\,dy$，由于 $\Phi$ 本身局部可积而 $f \in C_c^2$，导数可以合法地全部落在 $f$ 上，既证得 $u \in C^2$，又得 $\Delta u(x) = \int \Phi(y)\Delta_y f(x-y)\,dy$；第二步，把奇点隔离在一个半径 $\varepsilon$ 的小球 $B_\varepsilon(0)$ 内（球内积分因 $\int_{B_\varepsilon}|\Phi| \to 0$ 消失），在球外 $\mathbb{R}^d \setminus \overline{B_\varepsilon(0)}$ 上用**格林第二公式**把 $\Delta_y$ 搬回 $\Phi$ 上（利用 $\Delta\Phi = 0$ 消去体积分），边界上 $\Phi\frac{\partial f}{\partial\nu}$ 项趋于 $0$，而 $-f(x-y)\frac{\partial\Phi}{\partial\nu}$ 项恰好利用 $\Phi$ 的单位通量条件收束成球面平均 $-\frac{1}{|\partial B_\varepsilon|}\int_{\partial B_\varepsilon} f(x-y)\,dS \to -f(x)$！

---

### 纲领二：有界区域与特殊区域——格林函数、校正机制与反射法（§4.2）

**问题**：现在把全空间换成区域 $\Omega$，要求解 Dirichlet 边值问题：$-\Delta u = f$ 于 $\Omega$，且在边界上给定 $u|_{\partial\Omega} = g$。怎样导出解的表示公式，又怎样在特殊区域上把它显式算出来？

**核心想法（挖球表示 $\to$ 校正消去未知边界导数 $\to$ 几何反射造校正）**：
1. **直接套基本解会碰到什么障碍？**  
   对解 $u \in C^2(\overline{\Omega})$ 与基本解 $\Phi(y - x)$（$x \in \Omega$ 固定），在挖掉小球 $B_\varepsilon(x)$ 的区域 $\Omega \setminus \overline{B_\varepsilon(x)}$ 上套格林第二公式再令 $\varepsilon \to 0^+$，和纲领一完全一样的边界极限会抠出 $u(x)$，得到：
   $$u(x) = \int_\Omega \Phi(y-x)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(\Phi(y-x)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\Phi}{\partial\nu_y}(y-x)\right)dS(y).$$
   这个公式对任何 $u \in C^2(\overline{\Omega})$ 都成立，但没法直接解 Dirichlet 问题——因为边界上只给了 $u = g$，**法向导数 $\frac{\partial u}{\partial\nu}$ 是未知的**！

2. **引入校正函数 $\phi^x$ 与格林函数 $G(x, y)$**：  
   想消掉边界积分里的 $\Phi(y-x)\frac{\partial u}{\partial\nu}(y)$，只需找一个在 $\Omega$ 内处处调和（$\Delta_y \phi^x = 0$，从而不引入任何新奇点）、且在边界 $\partial\Omega$ 上恰好取值为 $\phi^x(y) = \Phi(y - x)$ 的**校正函数** $\phi^x(y)$。对 $u$ 和 $\phi^x$ 在整个 $\Omega$ 上用格林第二公式，再与上式相加，$\frac{\partial u}{\partial\nu}$ 项因系数为 $\Phi(y-x) - \phi^x(y) = 0$ 而彻底抵消！  
   由此自然定义**格林函数** $G(x, y) := \Phi(y - x) - \phi^x(y)$（形式上正是区域内 $-\Delta_y G = \delta_x$、边界上 $G = 0$ 的“带零边界条件的点源响应”），并得到解的表示公式：
   $$u(x) = \int_\Omega G(x, y)f(y)\,dy + \int_{\partial\Omega} K(x, y)g(y)\,dS(y), \qquad K(x, y) := -\frac{\partial G}{\partial\nu_y}(x, y).$$
   核函数 $K(x, y)$ 称为**泊松核**，它把边界值 $g$ 线性叠加成区域内部的调和解。同时，在挖去两个小球 $B_\varepsilon(x) \cup B_\varepsilon(y)$ 的区域上对 $G(x, z)$ 和 $G(y, z)$ 用格林第二公式，立刻证明对称性 $G(x, y) = G(y, x)$。

3. **如何在特殊区域上显式构造校正函数 $\phi^x$？（镜像反射与球面反演）**  
   对一般区域，求校正函数 $\phi^x$ 本身就要解拉普拉斯方程；但在几何高度对称的区域上，核心技巧是**把区域内的奇点 $x \in \Omega$ 反射到区域外的镜像点 $\overline{x} \notin \overline{\Omega}$**——既然 $\overline{x}$ 在区域外，$y \mapsto \Phi(y - \overline{x})$ 在 $\Omega$ 内自动调和，只要调整比例使它在边界 $\partial\Omega$ 上与 $\Phi(y - x)$ 相等即可！
   - **半空间 $\mathbb{R}^d_+ = \{x_1 > 0\}$**：关于边界超平面 $\{x_1 = 0\}$ 做镜像反射 $\overline{x} = (-x_1, \widetilde{x})$。边界上任意点 $y$ 到 $x$ 与 $\overline{x}$ 的距离天然相等（$|y-x| = |y-\overline{x}|$），所以直接取 $\phi^x(y) = \Phi(y - \overline{x})$ 即可！
   - **球 $B_R(0)$**：关于球面 $\partial B_R(0)$ 做反演 $\overline{x} = \frac{R^2}{|x|^2}x$。由初等几何（阿波罗尼斯球/圆引理），球面上任意点 $y$ 到 $x$ 与 $\overline{x}$ 的距离成固定比例 $|y-x| = \frac{|x|}{R}|y-\overline{x}|$，所以取 $\phi^x(y) = \Phi\!\left(\frac{|x|}{R}(y-\overline{x})\right)$（$x=0$ 时直接取常数 $\Phi(R)$）就在球面上恰好与 $\Phi(y-x)$ 相等！

4. **反向验证泊松公式的通用框架（逼近恒等元）**：  
   由于上述推导预设了光滑解存在（且半空间无界），得到泊松公式 $u(x) = \int_{\partial\Omega} K(x, y)g(y)\,dS(y)$ 后必须直接验证它是真解：
   - 对任意 $y \in \partial\Omega$，$x \mapsto K(x, y)$ 调和且光滑 $\implies$ 在积分号下求导得 $u \in C^\infty$ 且 $\Delta u = 0$；
   - $K(x, y) > 0$ 且 $\int_{\partial\Omega} K(x, y)\,dS(y) = 1$（对球直接把 $u \equiv 1$ 代入格林公式即得；对半空间在有界半圆球上对 $u \equiv 1$ 用格林公式并令半径 $R \to \infty$，偶极衰减给出半球面积分为 $O(R^{-1}) \to 0$）$\implies$ 既保证 $\|u\|_{L^\infty} \le \|g\|_{L^\infty}$，又可把误差写成 $u(x) - g(y_0) = \int K(x, y)(g(y) - g(y_0))\,dS(y)$；
   - 将积分按 $|y - y_0| < \delta$ 和 $|y - y_0| \ge \delta$ 拆成两段：近处靠 $g$ 的连续性控为 $\varepsilon$，远处靠 $x \to y_0$ 时泊松核分子（$x_1$ 或 $R^2 - |x|^2$）趋于 $0$ 而尾部积分消失，从而恢复边界极限 $\lim_{x \to y_0} u(x) = g(y_0)$。

---

### 纲领三：不依赖显式解的内部结构——平均值性质导出调和函数的全部刚性（§4.3）

**问题**：一般区域上写不出格林函数；不靠任何显式公式，直接从 $\Delta u = 0$ 能看出调和函数哪些本质特征？

**核心机制（一个总开关：平均值性质）**：
1. **为什么 $\Delta u = 0$ 等价于平均值性质？**  
   固定球心 $x$，考察同心球面平均值 $\phi(r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS$。把积分换元到单位球面 $\partial B_1(0)$ 上再对 $r$ 求导，链式法则恰好配出径向导数 $\nabla u(x+r\omega)\cdot\omega$，套一次散度定理就变成球内 $\Delta u$ 的平均积分：
   $$\phi'(r) = \frac{r}{d|B_r(x)|}\int_{B_r(x)} \Delta u(y)\,dy.$$
   这一条恒等式直接把“$\Delta u = 0$”和“$\phi(r)$ 与半径无关（恒等于 $\lim_{r\to 0^+}\phi(r) = u(x)$）”画上了等号；再按球坐标对半径积分，立刻推出实心球平均值也等于 $u(x)$。

2. **由平均值性质自然长出的五条核心刚性（每条的技术要点都在下面）**：
   - **自动光滑性（连续 + 平均值 $\implies C^\infty$ 且调和）**：选一个径向对称的 $C_c^\infty$ 磨光核 $\eta_\varepsilon$ 与 $u$ 做卷积 $u_\varepsilon = u * \eta_\varepsilon \in C^\infty$。在球坐标下把卷积拆成半径积分与球面积分，每一层球面平均都被平均值性质直接换回常数 $u(x)$，积出来竟然有 **$u_\varepsilon(x) \equiv u(x)$**！通常磨光只是逼近原函数，这里却恒等于原函数，故只要连续且满足平均值性质就自动无穷次可微并调和。
   - **强最大值原理与有界域唯一性**：若调和函数在连通域内点 $x_0$ 取到最大值 $M$，则 $M = u(x_0) = \frac{1}{|B_r(x_0)|}\int_{B_r(x_0)} u \le M$ 结合连续性迫使整球内 $u \equiv M$，于是集合 $\{x \in \Omega : u(x) = M\}$ 在 $\Omega$ 中既开又闭；由连通性它必为整个 $\Omega$，故 $u$ 为常数。对两个解的差用弱最大值原理立得有界域泊松方程解的唯一性。
   - **各阶导数局部估计 $\implies$ 实解析性、Liouville 定理与全空间解刻画**：
     - 调和函数的任意偏导数 $\partial_{x_j} v$ 依然调和；对 $\partial_{x_j} v$ 用实心球平均值性质再用散度定理，把导数搬到球面边界上，立刻得到一阶导数的点值界 $|\partial_{x_j} v(x_0)| \le \frac{d}{s}\|v\|_{L^\infty(\partial B_s(x_0))}$。
     - 对 $k=1$：先在 $B_{r/2}(x_0)$ 上用上式，再对球面上每个点 $x \in \partial B_{r/2}(x_0)$ 用球 $B_{r/2}(x) \subset B_r(x_0)$ 上的 $0$ 阶平均值性质把 $\|u\|_{L^\infty}$ 换成 $\|u\|_{L^1(B_r(x_0))}$。
     - 对一般 $k$ 阶导数：采用**同心薄壳归纳法**——每次剥去厚度 $s = r/k$ 的外壳把阶数降 $1$，剩余半径为 $\frac{k-1}{k}r$，共剥 $k$ 层，最终得到精确界 $|D^\alpha u(x_0)| \le \frac{(2^{d+1}dk)^k}{\alpha_d r^{d+k}}\|u\|_{L^1(B_r(x_0))}$。
     - **三条直接推论**：
       1. *实解析性*：把该估计一致地套在 $x_0$ 的邻域 $B_r(x_0)$ 上，利用初等不等式 $k^k \le e^k k! \le (de)^k \alpha!$ 刚好抵消 Taylor 级数分母里的 $\alpha!$，直接证明 Lagrange 余项 $R_N(x) \to 0$（注意仅证级数收敛不足以证解析，必须证余项趋于 $0$）；
       2. *Liouville 定理*：对全空间有界调和函数取 $k=1$，右端为 $O(\|u\|_{L^\infty}/r)$，令 $r \to \infty$ 立刻压出 $\nabla u \equiv 0$，即 $u$ 为常数；
       3. *两项推论*：$d \ge 3$ 时全空间 $-\Delta u = f$ 的有界解只差常数（因 $\Phi * f$ 有界）；且对半空间有界调和解的唯一性（差函数边界为 $0$），只需作关于边界的**奇延拓**（用球泊松公式 + 有界域唯一性验证跨过边界仍调和），再套 Liouville 定理即得差函数恒为 $0$！
   - **Harnack 不等式（非负调和函数取值可比）**：只要 $u \ge 0$ 且两点 $p, q$ 相距不超过 $r$（距边界超过 $2r$），就有包含关系 $B_r(q) \subset B_{2r}(p) \subset \Omega$，由非负性和实心球平均值立得体积比估计 $u(p) \ge \frac{|B_r|}{|B_{2r}|} u(q) = 2^{-d} u(q)$。对紧连通子集 $V \Subset \Omega$，用有限个半径 $r/2$ 的球覆盖并连成链，迭代有限步即得一致常数 $\sup_V u \le C(V)\inf_V u$。

3. **横向对比：热方程的平均值公式**  
   拉普拉斯平均值公式中的球面 $\partial B_r(x)$ 恰好是基本解 $\Phi(x-y)$ 的等值面。热方程 $u_t = \Delta u$ 类比地取热核 $G(t-s, x-y)$ 的等值面围成“热球” $E(t,x;r)$（完全落在过去时间 $s \le t$ 内，体现因果性），同样可通过对 $r$ 求导 + 分部积分建立热方程的平均值公式。

---

### 纲领四：脱离显式解与平均值性质的普适稳定性工具——$L^2$ 能量法与 $L^\infty$ 屏障法（§4.4–4.5）

**问题**：当方程加入非负零阶项变为 $Lu := -\Delta u + c(x)u = f$（$c \ge 0$）时，基本解与平均值性质都不再成立。如何不依赖显式解，直接建立解对数据 $(f, g)$ 的先验估计（从而立刻得到唯一性与稳定性）？

**两条互为补充的路线（积分视角 vs. 逐点视角）**：
1. **积分路线：$L^2$ 能量方法（§4.4）**
   - 对齐次边值问题 $-\Delta u + cu = f$、$u|_{\partial\Omega} = 0$，两边乘以 $u$ 积分并套格林第一公式，边界项因 $u|_{\partial\Omega} = 0$ 消失，得到**能量等式**：
     $$\int_\Omega |\nabla u|^2\,dx + \int_\Omega c(x)|u|^2\,dx = \int_\Omega f u\,dx.$$
   - 用带参数 $\varepsilon > 0$ 的 Cauchy–Young 不等式把右端拆成 $\frac{1}{2\varepsilon}\int f^2 + \frac{\varepsilon}{2}\int u^2$。此时唯一需要解决的是：**怎么把右端冒出来的 $\frac{\varepsilon}{2}\int u^2$ 吸收回左端？**
     - 若 $c(x) \ge c_0 > 0$，左端本来就有 $c_0\int u^2$，直接取 $\varepsilon = c_0$ 移项吸收，**完全不需要区域有界**；
     - 若只有 $c \ge 0$ 但区域 $\Omega$ 有界（落入宽为 $L$ 的条带内），由于 $u|_{\partial\Omega} = 0$，从每一点沿坐标轴向左碰到边界用微积分基本定理 + Cauchy–Schwarz，4 行即证 **Poincaré 不等式** $\int_\Omega u^2 \le L^2 \int_\Omega |\nabla u|^2$，于是可以把 $\frac{\varepsilon}{2}\int u^2$ 吸收到左端的梯度能量 $\int |\nabla u|^2$ 里，一举得到 $\|u\|_{L^2}^2 + \|\nabla u\|_{L^2}^2 \le C\|f\|_{L^2}^2$。

2. **逐点路线：$L^\infty$ 弱最大值原理与屏障函数（§4.5）**
   - 弱最大值原理不依赖平均值性质，只需多元微积分的二阶极值条件：若 $u$ 在内点 $x_0 \in \Omega$ 取到正最大值 $u(x_0) > 0$，则 $\operatorname{Hess} u(x_0)$ 半负定，故 $-\Delta u(x_0) \ge 0$；又 $c(x_0) \ge 0$，因此 $Lu(x_0) \ge 0$。这立刻排除了严格次解 $Lu < 0$ 在内部取正最大值的可能。
   - 对非严格次解 $Lu \le 0$，需要做一个微小扰动把它变成严格次解再令 $\varepsilon \to 0^+$（注意这里容易犯符号错误：对 $L = -\Delta + c$ 不能用 $u - \varepsilon|x|^2$，因为 $-\Delta(-\varepsilon|x|^2) = +2d\varepsilon > 0$ 符号反了；也不能直接用 $u + \varepsilon|x|^2$，因为 $+c\varepsilon|x|^2$ 可能抵消 $-2d\varepsilon$）。正确做法有两种：要么先限制到开集 $V = \{u > 0\}$ 上把非负项 $cu$ 丢掉归约到 $-\Delta u \le 0$ 再加 $\varepsilon|x|^2$；要么构造非正的指数扰动 $\varepsilon(e^{x_1} - M) \le 0$ 使 $-\Delta$ 项与 $c$ 项同时非正。
   - 由此立得**比较原理**（$Lu \le Lv$ 且边界 $u \le v \implies \overline{\Omega}$ 上 $u \le v$）。要对非齐次方程 $-\Delta u + cu = f$、$u|_{\partial\Omega}=g$ 证逐点估计 $\max_{\overline{\Omega}}|u| \le C(\sup|f| + \max_{\partial\Omega}|g|)$，只需显式造一个**屏障函数** $w \ge 0$，使内部满足 $Lw \ge F := \sup_\Omega |f|$、边界满足 $w|_{\partial\Omega} \ge G := \max_{\partial\Omega}|g|$，比较原理立刻锁定 $-w \le u \le w$。对无一阶项的 $-\Delta + c$，在条带 $\Omega \subset [-L, L] \times \mathbb{R}^{d-1}$ 上直接取二次屏障 $w(x) = G + \frac{F}{2}(L^2 - x_1^2)$，一步给出紧估计 $\max_{\overline{\Omega}}|u| \le G + \frac{L^2}{2}F$。

---

# 4.1 基本解与全空间泊松方程

我们希望先在全空间 $\mathbb{R}^d$ 上求解泊松方程 $-\Delta u = f$。

形式上，如果能找到函数 $\Phi$ 满足
$$-\Delta \Phi(x) = \delta_0(x), \qquad x \in \mathbb{R}^d$$
（其中 $\delta_0$ 为原点处的 Dirac 分布），则称 $\Phi$ 为拉普拉斯算子的**基本解（fundamental solution）**。同理，对给定区域 $\Omega$ 与内点 $x \in \Omega$，若 $G(x, y)$ 作为 $y$ 的函数形式上满足
$$-\Delta_y G(x, y) = \delta_x(y) \quad (\text{于 } \Omega), \qquad G(x, y) = 0 \quad (\text{于 } \partial\Omega),$$
则称 $G$ 为 $\Omega$ 的**格林函数（Green's function）**。

在进入严格证明前，先看格林函数为何能解 Dirichlet 问题
$$-\Delta u = 0 \quad (\text{于 }\Omega), \qquad u = g \quad (\text{于 }\partial\Omega) \tag{4.1}$$
（以及非齐次泊松方程 $-\Delta u = f$）：形式上把 $u(y)$ 与 $G(x, y)$ 代入格林第二公式，因 $G|_{\partial\Omega} = 0$，得
$$\begin{aligned}
u(x) &= \int_\Omega \delta_x(y) u(y)\,dy = \int_\Omega (-\Delta_y G(x, y)) u(y)\,dy \\
&= \int_\Omega G(x, y)(-\Delta u(y))\,dy - \int_{\partial\Omega} \frac{\partial G}{\partial\nu_y}(x, y) u(y)\,dS(y) + \int_{\partial\Omega} G(x, y)\frac{\partial u}{\partial\nu}(y)\,dS(y) \\
&= \int_\Omega G(x, y)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(-\frac{\partial G}{\partial\nu_y}(x, y)\right)g(y)\,dS(y). \tag{4.2}
\end{aligned}$$
下面先用两种方法启发式地求出基本解 $\Phi$，再给出严格验证（定理 4.1）；格林函数的严格推导则在 §4.2 完成。

---

## 4.1.1 傅里叶变换法（$d \ge 3$ 的启发式推导）

采用傅里叶变换约定 $\widehat{f}(\xi) := \int_{\mathbb{R}^d} f(x) e^{-2\pi i x\cdot\xi}\,dx$（此时 $\widehat{-\Delta f}(\xi) = 4\pi^2 |\xi|^2 \widehat{f}(\xi)$）。对形式方程 $-\Delta\Phi = \delta_0$ 取傅里叶变换得
$$4\pi^2|\xi|^2 \widehat{\Phi}(\xi) = 1,$$
因而形式上
$$\Phi(x) = \left(\frac{1}{4\pi^2|\xi|^2}\right)^\vee = \int_{\mathbb{R}^d} \frac{e^{2\pi i x\cdot\xi}}{4\pi^2|\xi|^2}\,d\xi. \tag{4.3}$$
注意：被积函数在原点 $|\xi| \to 0$ 附近形如 $|\xi|^{-2}$，球坐标下体积元为 $|\xi|^{d-1}d|\xi|$，因此只有在 **$d \ge 3$** 时它在原点附近局部可积（在 $|\xi|\to\infty$ 处则只在分布/振荡积分意义下理解）。所以这一推导仅作为 $d \ge 3$ 时确定 $\Phi$ 形式的启发：

1. **旋转不变性**：对任意正交矩阵 $O \in O(d)$，作变量代换 $\eta = O^T\xi$（$|O\eta| = |\eta|$ 且 $|\det O| = 1$），形式上有
   $$\Phi(Ox) = \int_{\mathbb{R}^d} \frac{e^{2\pi i (Ox)\cdot\xi}}{4\pi^2|\xi|^2}\,d\xi = \int_{\mathbb{R}^d} \frac{e^{2\pi i x\cdot (O^T\xi)}}{4\pi^2|O^T\xi|^2}\,d\xi = \Phi(x),$$
   故 $\Phi$ 是径向函数：$\Phi(x) = \Phi(|x|)$。
2. **缩放齐次性**：对任意 $\lambda > 0$，作变量代换 $\eta = \lambda\xi$（$d\xi = \lambda^{-d}d\eta$），得
   $$\Phi(\lambda x) = \int_{\mathbb{R}^d} \frac{e^{2\pi i x\cdot(\lambda\xi)}}{4\pi^2|\xi|^2}\,d\xi = \frac{1}{\lambda^{d-2}} \int_{\mathbb{R}^d} \frac{e^{2\pi i x\cdot\eta}}{4\pi^2|\eta|^2}\,d\eta = \lambda^{2-d}\Phi(x).$$
   因此当 $d \ge 3$ 时，必然有
   $$\Phi(x) = c_d |x|^{2-d}.$$
3. **确定常数 $c_d$**：对包含原点的球 $B_r(0)$，形式上由散度定理要求
   $$1 = \int_{B_r(0)} \delta_0(x)\,dx = \int_{B_r(0)} (-\Delta\Phi)\,dx = -\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS.$$
   在 $\partial B_r(0)$ 上外法向为径向，$\frac{\partial\Phi}{\partial\nu} = \Phi'(r) = -(d-2)c_d r^{1-d}$，代入得
   $$1 = (d-2)c_d r^{1-d} \cdot |\partial B_r(0)| = (d-2)c_d r^{1-d} \cdot d\alpha_d r^{d-1} = d(d-2)\alpha_d c_d,$$
   从而
   $$c_d = \frac{1}{d(d-2)\alpha_d}, \qquad \alpha_d = |B_1(0)| = \frac{\pi^{d/2}}{\Gamma(d/2+1)}.$$

---

## 4.1.2 球对称性论证（统一处理全部维数 $d \ge 1$）

傅里叶积分在 $d = 1, 2$ 时原点不可积，但拉普拉斯方程的旋转不变性在所有维数下都成立。因此直接寻找在 $x \ne 0$ 处调和的径向函数 $\Phi(x) = v(r)$（$r = |x|$），可以一次性求出全部维数的基本解。

**引理 4.2（径向函数的拉普拉斯算子）**：设 $u(x) = v(r)$（$r = |x| > 0$），$v \in C^2(0, \infty)$。则
$$\Delta u(x) = v''(r) + \frac{d-1}{r}v'(r).$$

**证明**：对 $r = (x_1^2 + \cdots + x_d^2)^{1/2}$ 求偏导得 $\partial_{x_i} r = \frac{x_i}{r}$。由链式法则：
$$\begin{aligned}
\partial_{x_i} u(x) &= v'(r)\frac{x_i}{r}, \\
\partial_{x_i}^2 u(x) &= v''(r)\frac{x_i^2}{r^2} + v'(r)\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right).
\end{aligned}$$
对 $i = 1, \dots, d$ 求和并利用 $\sum_{i=1}^d x_i^2 = r^2$，即得 $\Delta u = v''(r) + \frac{d-1}{r}v'(r)$。$\square$

令 $\Delta\Phi = 0$（$r > 0$），引理 4.2 给出常微分方程 $v''(r) + \frac{d-1}{r}v'(r) = 0$。两边同乘 $r^{d-1}$，立刻化为全导数：
$$\bigl(r^{d-1} v'(r)\bigr)' = 0 \implies v'(r) = \frac{a}{r^{d-1}}$$
（$a$ 为常数）。积分一次（并舍去无影响的加性常数，因为 $\Delta(\text{常数}) = 0$），得
$$v(r) = \begin{cases}
a r, & d = 1, \\
a \log r, & d = 2, \\
\dfrac{a}{2-d} r^{2-d}, & d \ge 3.
\end{cases}$$
再由归一化条件 $\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS = -1$（$d=1$ 时 $\partial B_r(0) = \{-r, r\}$，两处外法导数之和为 $v'(r) + v'(r) = 2a$；一般 $d \ge 1$ 统一有 $d\alpha_d r^{d-1}\cdot v'(r) = d\alpha_d a = -1$，注意 $\alpha_1 = 2$），解得 $a = -\frac{1}{d\alpha_d}$。

由此得到**所有维数下的基本解**：
$$\Phi(x) := \begin{cases}
-\dfrac{1}{2}|x|, & d = 1, \\[6pt]
-\dfrac{1}{2\pi}\log|x|, & d = 2, \\[6pt]
\dfrac{1}{d(d-2)\alpha_d}|x|^{2-d}, & d \ge 3,
\end{cases} \qquad (x \in \mathbb{R}^d \setminus \{0\}).$$
并且所有维数下，**$\nabla\Phi(x)$ 具有完全统一的表达式**：
$$\nabla\Phi(x) = v'(r)\frac{x}{r} = -\frac{1}{d\alpha_d}\frac{x}{|x|^d} \qquad (x \ne 0). \tag{4.4}$$
由此直接看出奇点附近的量级估计：$|D\Phi(x)| \le C|x|^{1-d}$，$|D^2\Phi(x)| \le C|x|^{-d}$。

---

## 4.1.3 严格验证：求解全空间泊松方程

虽然对 $y \ne x$ 有 $\Delta_x \Phi(x-y) = 0$，但由于 $|D^2\Phi(x-y)| \sim |x-y|^{-d}$ 在奇点 $y=x$ 处不可积，绝不能直接把 $\Delta_x$ 放进 $\int \Phi(x-y)f(y)\,dy$ 积分号下得出 $\Delta u = 0$。正确的做法是先把导数通过卷积换元转移到光滑函数 $f$ 上，再挖掉奇点附近的小球 $B_\varepsilon(0)$ 做分部积分。

**定理 4.1（求解全空间泊松方程，涵盖全部维数 $d \ge 1$）**：设 $f \in C_c^2(\mathbb{R}^d)$，定义卷积
$$u(x) := (\Phi * f)(x) = \int_{\mathbb{R}^d} \Phi(x - y)f(y)\,dy = \int_{\mathbb{R}^d} \Phi(y)f(x - y)\,dy.$$
（特别地，当 $d \ge 3$ 时，$u(x) = \frac{1}{d(d-2)\alpha_d}\int_{\mathbb{R}^d} \frac{f(y)}{|x-y|^{d-2}}\,dy$。）则 $u \in C^2(\mathbb{R}^d)$，且在 $\mathbb{R}^d$ 上满足
$$-\Delta u = f.$$

**证明**：
1. **$u \in C^2(\mathbb{R}^d)$**：对任意维数 $d \ge 1$，$\Phi$ 都是局部可积的（$\int_{B_R(0)} |\Phi(y)|\,dy < \infty$）。因为 $f \in C_c^2(\mathbb{R}^d)$，当 $h \to 0$ 时差商 $\frac{f(x+he_i-y) - f(x-y)}{h}$ 支集落在统一有界球内且一致收敛到 $\partial_{x_i} f(x-y)$，故由控制收敛定理可将一阶、二阶偏导数直接移到 $f$ 上：
   $$\partial_{x_i} u(x) = \int_{\mathbb{R}^d} \Phi(y)\partial_{x_i} f(x-y)\,dy, \qquad \partial_{x_i x_j} u(x) = \int_{\mathbb{R}^d} \Phi(y)\partial_{x_i x_j} f(x-y)\,dy.$$
   右端关于 $x$ 连续，故 $u \in C^2(\mathbb{R}^d)$。

2. **计算 $\Delta u(x)$**：固定 $x \in \mathbb{R}^d$ 和 $\varepsilon > 0$。注意 $\Delta_x f(x-y) = \Delta_y f(x-y)$。将积分拆成奇点小球内外两部分：
   $$\Delta u(x) = \int_{B_\varepsilon(0)} \Phi(y)\Delta_y f(x-y)\,dy + \int_{\mathbb{R}^d \setminus B_\varepsilon(0)} \Phi(y)\Delta_y f(x-y)\,dy =: I_\varepsilon + J_\varepsilon.$$
   - **小球内部 $I_\varepsilon \to 0$**：
     $$|I_\varepsilon| \le \|\Delta f\|_{L^\infty} \int_{B_\varepsilon(0)} |\Phi(y)|\,dy \le \begin{cases} C\varepsilon^2, & d = 1\text{ 或 } d \ge 3, \\ C\varepsilon^2|\log\varepsilon|, & d = 2, \end{cases}$$
     故 $\varepsilon \to 0^+$ 时 $I_\varepsilon \to 0$。
   - **小球外部 $J_\varepsilon$（格林第二公式）**：因 $f$ 具紧支集，取足够大的球 $B_R(0)$ 使 $y \mapsto f(x-y)$ 在 $\partial B_R(0)$ 附近恒为零。在区域 $V_\varepsilon := B_R(0) \setminus \overline{B_\varepsilon(0)}$ 上应用格林第二公式。务必注意方向：**$V_\varepsilon$ 沿内边界 $\partial B_\varepsilon(0)$ 的外法向单位向量 $\nu$ 指向小球内部**，即 $\nu(y) = -\frac{y}{|y|} = -\frac{y}{\varepsilon}$。因 $\Delta\Phi(y) = 0$ 于 $V_\varepsilon$，故
     $$\begin{aligned}
     J_\varepsilon &= \int_{V_\varepsilon} \Delta\Phi(y) f(x-y)\,dy + \int_{\partial B_\varepsilon(0)} \left(\Phi(y)\frac{\partial_y f(x-y)}{\partial\nu} - f(x-y)\frac{\partial\Phi}{\partial\nu}(y)\right)dS(y) \\
     &= \int_{\partial B_\varepsilon(0)} \Phi(y)\frac{\partial_y f(x-y)}{\partial\nu}\,dS(y) - \int_{\partial B_\varepsilon(0)} f(x-y)\frac{\partial\Phi}{\partial\nu}(y)\,dS(y) \\
     &=: J_{\varepsilon, 1} + J_{\varepsilon, 2}.
     \end{aligned}$$
     对 $J_{\varepsilon, 1}$：
     $$|J_{\varepsilon, 1}| \le \|Df\|_{L^\infty} \int_{\partial B_\varepsilon(0)} |\Phi(y)|\,dS(y) \le \begin{cases} C\varepsilon, & d = 1\text{ 或 } d \ge 3, \\ C\varepsilon|\log\varepsilon|, & d = 2, \end{cases}$$
     故 $J_{\varepsilon, 1} \to 0$。  
     对 $J_{\varepsilon, 2}$：由（4.4）和 $\nu(y) = -y/\varepsilon$，在 $\partial B_\varepsilon(0)$ 上恒有
     $$\frac{\partial\Phi}{\partial\nu}(y) = \nabla\Phi(y)\cdot\left(-\frac{y}{\varepsilon}\right) = +\frac{1}{d\alpha_d \varepsilon^{d-1}} = \frac{1}{|\partial B_\varepsilon(0)|}.$$
     （$d = 1$ 时 $\partial B_\varepsilon(0) = \{-\varepsilon, \varepsilon\}$，指向 $(-\varepsilon, \varepsilon)$ 内部的方向在 $\varepsilon$ 处为 $-1$、在 $-\varepsilon$ 处为 $+1$，两处方向导数皆为 $+\frac{1}{2}$，和恰为 $1$。）因此
     $$J_{\varepsilon, 2} = -\frac{1}{|\partial B_\varepsilon(0)|}\int_{\partial B_\varepsilon(0)} f(x-y)\,dS(y) \longrightarrow -f(x) \qquad (\varepsilon \to 0^+)$$
     （由 $f$ 在 $x$ 处连续即得：$|J_{\varepsilon, 2} + f(x)| \le \sup_{|y|=\varepsilon}|f(x-y) - f(x)| \to 0$）。

合并得 $\Delta u(x) = \lim_{\varepsilon \to 0^+}(I_\varepsilon + J_{\varepsilon,1} + J_{\varepsilon,2}) = -f(x)$，即 $-\Delta u = f$。$\square$

**注 4.1**：回顾上述证明，除了 $\Delta\Phi = 0$（$x \ne 0$）之外，真正用到的只有三条性质：
$$\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial n}\,dS = -1 \quad (\text{这里 } n = y/r \text{ 为球外法向}), \qquad \int_{B_r(0)} |\Phi(y)|\,dy \to 0, \qquad \int_{\partial B_r(0)} |\Phi(y)|\,dS \to 0 \quad (r \to 0^+).$$
这三条对所有维数 $d \ge 1$ 均成立。

---

**物理例子（三维静电场与库仑定律）**：当 $d = 3$ 时，$\alpha_3 = \frac{4\pi}{3}$，故基本解为 $\Phi(x) = \frac{1}{4\pi|x|}$。在静电场中，麦克斯韦方程给出电场 $\vec{E}$ 满足
$$\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0}, \qquad \nabla\times\vec{E} = 0,$$
其中 $\rho$ 为电荷密度，$\varepsilon_0$ 为真空介电常数。无旋条件 $\nabla\times\vec{E} = 0$ 表明存在标量势函数；按物理习惯取 $\vec{E} = -\nabla\varphi$（电势），代入第一式得泊松方程 $-\Delta\varphi = \frac{\rho}{\varepsilon_0}$（若取 $\vec{E} = +\nabla\widetilde{\Phi}$，则 $\Delta\widetilde{\Phi} = \frac{\rho}{\varepsilon_0}$，两者仅差一个负号）。对位于原点、电荷量为 $q$ 的点电荷 $\rho(x) = q\delta_0(x)$，电势正是三维基本解的倍数：
$$\varphi(x) = \frac{q}{4\pi\varepsilon_0 |x|} \qquad \left(\text{相应 } \widetilde{\Phi}(x) = -\frac{q}{4\pi\varepsilon_0 |x|}\right),$$
取负梯度（或正梯度）即得电场强度：
$$\vec{E}(x) = -\nabla\varphi(x) = \frac{q}{4\pi\varepsilon_0 |x|^2}\cdot\frac{x}{|x|}.$$
这就是**库仑定律**：静电力与距离平方成反比，实质上是三维空间中 $\nabla\Phi(x) \propto \frac{x}{|x|^3}$ 的几何结果。

---

# 4.2 格林函数与泊松核

本节设 $d \ge 2$，讨论有界区域以及半空间、球等特殊区域上的 Dirichlet 边值问题：
$$\begin{cases}
-\Delta u = f, & \text{于 }\Omega, \\
u = g, & \text{于 }\partial\Omega.
\end{cases} \tag{4.5}$$

## 4.2.1 一般有界区域上格林函数的推导与对称性

设 $\Omega \subset \mathbb{R}^d$ 为有界 $C^1$ 区域，$u \in C^2(\overline{\Omega})$。固定 $x \in \Omega$，取充分小的 $\varepsilon > 0$ 使 $\overline{B_\varepsilon(x)} \subset \Omega$，在挖洞区域 $V_\varepsilon := \Omega \setminus \overline{B_\varepsilon(x)}$ 上对 $u(y)$ 与 $\Phi(y-x)$ 应用格林第二公式。与定理 4.1 证明完全相同的边界极限计算（沿 $\partial B_\varepsilon(x)$ 的指向球内法向导数给出 $+u(x)$，含 $\Phi$ 项趋于 $0$），令 $\varepsilon \to 0^+$ 得到对一切 $u \in C^2(\overline{\Omega})$ 成立的恒等式：
$$u(x) = \int_\Omega \Phi(y-x)(-\Delta u(y))\,dy + \int_{\partial\Omega} \left(\Phi(y-x)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\Phi}{\partial\nu_y}(y-x)\right)dS(y). \tag{4.6}$$

**为什么需要引入校正函数**：在 Dirichlet 问题（4.5）中，边界上已知 $u = g$，但法向导数 $\frac{\partial u}{\partial\nu}$ 是**未知的**。为了从（4.6）中消去 $\frac{\partial u}{\partial\nu}$，对固定的 $x \in \Omega$，引入**校正函数（corrector function）** $\phi^x(y)$，使其满足边值问题
$$\begin{cases}
\Delta_y \phi^x(y) = 0, & y \in \Omega, \\
\phi^x(y) = \Phi(y-x), & y \in \partial\Omega.
\end{cases} \tag{4.7}$$
因为 $\phi^x$ 在 $\Omega$ 内调和且无奇点，直接在整个 $\Omega$ 上对 $u$ 与 $\phi^x$ 用格林第二公式，得
$$0 = \int_\Omega \phi^x(y)\Delta u(y)\,dy + \int_{\partial\Omega}\left(u(y)\frac{\partial\phi^x}{\partial\nu}(y) - \phi^x(y)\frac{\partial u}{\partial\nu}(y)\right)dS(y).$$
由于 $\phi^x|_{\partial\Omega} = \Phi(\cdot - x)|_{\partial\Omega}$，将上式与（4.6）相加，$\frac{\partial u}{\partial\nu}$ 项正好抵消！

**定义（格林函数）**：定义区域 $\Omega$ 的**格林函数**为
$$G(x, y) := \Phi(y - x) - \phi^x(y) \qquad (x, y \in \Omega,\ x \ne y).$$
（这也给出了一般区域上构造格林函数的思路：若能求解拉普拉斯方程（4.7），则 $G(x,y) = \Phi(y-x) - \phi^x(y)$ 即满足形式方程 $-\Delta_y G(x,y) = \delta_x(y)$ 与边界条件 $G(x,y)|_{y\in\partial\Omega} = 0$。）

将（4.5）代入消去 $\frac{\partial u}{\partial\nu}$ 后的恒等式，立即得到一般表示公式：

**定理（格林表示公式）**：设 $\Omega$ 为有界 $C^1$ 区域且存在如上校正函数 $\phi^x$（$x \in \Omega$）。若 $u \in C^2(\overline{\Omega})$ 是 Dirichlet 问题（4.5）的解，则
$$u(x) = \int_\Omega G(x, y) f(y)\,dy + \int_{\partial\Omega}\left(-\frac{\partial G}{\partial\nu_y}(x, y)\right)g(y)\,dS(y) \qquad (x \in \Omega). \tag{4.8}$$
其中 $\frac{\partial G}{\partial\nu_y}(x, y) := \nabla_y G(x, y)\cdot\nu(y)$ 表示 $G$ 关于第二变量 $y$ 的边界外法向导数。核函数 $K(x, y) := -\frac{\partial G}{\partial\nu_y}(x, y)$ 称为区域 $\Omega$ 的**泊松核（Poisson kernel）**。

接下来证明格林函数关于两变量对称。

**定理 4.5（格林函数的对称性）**：对任意 $x, y \in \Omega$ 且 $x \ne y$，有
$$G(x, y) = G(y, x).$$

**证明**：
- *形式直觉*：因 $-\Delta_z G(x, z) = \delta_x(z)$、$-\Delta_z G(y, z) = \delta_y(z)$ 且两者在 $\partial\Omega$ 上均为 $0$，形式上用格林第二公式得 $G(y, x) = \int_\Omega \delta_x(z) G(y, z)\,dz = \int_\Omega (-\Delta_z G(x,z)) G(y,z)\,dz = \int_\Omega G(x,z)(-\Delta_z G(y,z))\,dz = G(x, y)$。
- *严格证明*：固定 $x \ne y \in \Omega$，令 $v(z) := G(x, z)$，$w(z) := G(y, z)$。则 $v$ 在 $\Omega \setminus \{x\}$ 调和、$w$ 在 $\Omega \setminus \{y\}$ 调和，且 $v = w = 0$ 于 $\partial\Omega$。取充分小的 $\varepsilon > 0$ 使 $\overline{B_\varepsilon(x)}, \overline{B_\varepsilon(y)} \subset \Omega$ 且两球不相交，在区域 $V_\varepsilon := \Omega \setminus \bigl(\overline{B_\varepsilon(x)} \cup \overline{B_\varepsilon(y)}\bigr)$ 上对 $v, w$ 应用格林第二公式。因 $\Delta v = \Delta w = 0$ 于 $V_\varepsilon$ 且 $\partial\Omega$ 上 $v = w = 0$，只剩两个小球面的积分：
  $$\int_{\partial B_\varepsilon(x)} \left(\frac{\partial v}{\partial\nu} w - \frac{\partial w}{\partial\nu} v\right)dS(z) + \int_{\partial B_\varepsilon(y)} \left(\frac{\partial v}{\partial\nu} w - \frac{\partial w}{\partial\nu} v\right)dS(z) = 0,$$
  其中 $\nu$ 在两个球面上均指向球内。在 $\partial B_\varepsilon(x)$ 上，$w$ 光滑而 $v(z) = \Phi(z-x) - \phi^x(z)$（$\phi^x$ 在 $x$ 附近光滑），同定理 4.1 计算得：
  $$\int_{\partial B_\varepsilon(x)} \frac{\partial w}{\partial\nu} v\,dS \to 0, \qquad \int_{\partial B_\varepsilon(x)} \frac{\partial v}{\partial\nu} w\,dS = \int_{\partial B_\varepsilon(x)} \frac{\partial\Phi(z-x)}{\partial\nu} w(z)\,dS + o(1) \to w(x).$$
  同理，第二个球面积分在 $\varepsilon \to 0^+$ 时趋于 $-v(y)$。故 $w(x) - v(y) = 0$，即 $G(y, x) = G(x, y)$。$\square$

---

## 4.2.2 特殊区域上的显式格林函数与泊松公式

一般区域上（4.7）不易显式求解，但在**半空间**和**球**上，利用几何反射可以把区域内的奇点映到区域外，直接写出校正函数 $\phi^x$。

### 情形 1：半空间 $\Omega = \mathbb{R}^d_+ := \{x = (x_1, \widetilde{x}) \in \mathbb{R}^d : x_1 > 0\}$（$\widetilde{x} \in \mathbb{R}^{d-1}$）

对 $x = (x_1, \widetilde{x}) \in \mathbb{R}^d_+$，定义它关于超平面 $\partial\mathbb{R}^d_+ = \{x_1 = 0\}$ 的镜像反射点 $\overline{x} := (-x_1, \widetilde{x}) \notin \overline{\mathbb{R}^d_+}$。令校正函数 $\phi^x(y) := \Phi(y - \overline{x})$，并定义半空间格林函数：
$$G(x, y) := \Phi(y - x) - \Phi(y - \overline{x}) \qquad (x, y \in \mathbb{R}^d_+,\ x \ne y).$$
显然对固定的 $x \in \mathbb{R}^d_+$，因 $\overline{x} \notin \overline{\mathbb{R}^d_+}$，有 $\Delta_y \phi^x(y) = 0$ 于 $\mathbb{R}^d_+$；当 $y = (0, \widetilde{y}) \in \partial\mathbb{R}^d_+$ 时，$|y - x| = |y - \overline{x}|$，故 $G(x, y) = 0$。

计算边界外法向导数：在 $\partial\mathbb{R}^d_+ = \{y_1 = 0\}$ 上，单位外法向量为 $\nu = (-1, 0, \dots, 0)$，故 $-\frac{\partial G}{\partial\nu_y} = +\partial_{y_1} G$。由统一梯度公式（4.4）：
$$\partial_{y_1} G(x, y) = -\frac{1}{d\alpha_d}\left(\frac{y_1 - x_1}{|y - x|^d} - \frac{y_1 + x_1}{|y - \overline{x}|^d}\right).$$
令 $y_1 = 0$（此时 $|y - x| = |y - \overline{x}| = \bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{1/2}$），得到**半空间的泊松核**：
$$K(x, \widetilde{y}) := -\left.\frac{\partial G}{\partial\nu_y}(x, y)\right|_{y_1 = 0} = \frac{2x_1}{d\alpha_d}\frac{1}{\bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{d/2}} \qquad (x \in \mathbb{R}^d_+,\ \widetilde{y} \in \mathbb{R}^{d-1}). \tag{4.9}$$
特别地，当 $d = 2$ 时，$\alpha_2 = \pi$，有 $K(x, y_2) = \frac{1}{\pi}\frac{x_1}{x_1^2 + (x_2 - y_2)^2}$，即复分析中的半平面泊松核。

由此得到半空间 Dirichlet 问题（$-\Delta u = 0$ 于 $\mathbb{R}^d_+$，$u(0, \widetilde{y}) = g(\widetilde{y})$）的候选解——**半空间泊松公式**：
$$u(x) = \int_{\mathbb{R}^{d-1}} K(x, \widetilde{y}) g(\widetilde{y})\,d\widetilde{y} = \frac{2x_1}{d\alpha_d}\int_{\mathbb{R}^{d-1}} \frac{g(\widetilde{y})}{\bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{d/2}}\,d\widetilde{y}. \tag{4.10}$$

由于半空间 $\mathbb{R}^d_+$ 无界，前面的有界区域推导不能自动保证（4.10）是解，必须直接验证。为此先确认泊松核的归一化性质：

**引理（半空间泊松核积分为 $1$）**：对任意 $x \in \mathbb{R}^d_+$，有 $\displaystyle\int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})\,d\widetilde{y} = 1$。

**证明**：固定 $x \in \mathbb{R}^d_+$，取大半径 $R > 2|x|$，在有界半圆球 $U_R := B_R(0) \cap \mathbb{R}^d_+$ 上对常值函数 $u \equiv 1$ 与半空间格林函数 $G(x, y) = \Phi(y-x) - \Phi(y-\overline{x})$ 做格林第二公式（同（4.6）挖去 $B_\varepsilon(x)$ 后令 $\varepsilon \to 0^+$）。因为 $\Delta u \equiv 0$ 且 $\partial U_R$ 由底面盘 $D_R := \{y_1=0, |\widetilde{y}| \le R\}$（其上 $G=0$）和半球面 $S_R^+ := \partial B_R(0) \cap \mathbb{R}^d_+$ 组成，得
$$1 = \int_{D_R} K(x, \widetilde{y})\,d\widetilde{y} - \int_{S_R^+} \frac{\partial G}{\partial\nu_y}(x, y)\,dS(y).$$
在 $S_R^+$ 上，对 $\nabla_y \Phi(y - z)$ 在 $z = x$ 与 $z = \overline{x}$ 之间用中值定理，由 $|D^2\Phi(w)| \le C|w|^{-d}$ 得 $|\nabla_y G(x, y)| = |\nabla_y\Phi(y-x) - \nabla_y\Phi(y-\overline{x})| \le C|x - \overline{x}|R^{-d} = O(R^{-d})$；而 $|S_R^+| = O(R^{d-1})$，故半球面积分为 $O(R^{-1}) \to 0$（$R \to \infty$）。令 $R \to \infty$ 即得 $\int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})\,d\widetilde{y} = 1$。$\square$

**命题 4.4（半空间泊松公式的严格验证）**：设 $g \in C_b(\mathbb{R}^{d-1})$（连续有界），由（4.10）定义 $u$。则：
1. $u \in C^\infty(\mathbb{R}^d_+) \cap L^\infty(\mathbb{R}^d_+)$，且在 $\mathbb{R}^d_+$ 中满足 $\Delta u = 0$；
2. 对每个 $\widetilde{y}_0 \in \mathbb{R}^{d-1}$，满足边界极限 $\displaystyle\lim_{\mathbb{R}^d_+ \ni x \to (0, \widetilde{y}_0)} u(x) = g(\widetilde{y}_0)$；
3. $u$ 是半空间 Dirichlet 问题的**唯一有界解**。（若去掉有界性，解不唯一：对任意常数 $k \in \mathbb{R}$，$\widetilde{u}(x) = u(x) + k x_1$ 也是满足相同边界条件的调和函数。）

**证明**：
1. **调和、光滑与有界**：由反射等距性 $|y - \overline{x}| = |\overline{y} - x|$ 直接有 $G(x, y) = \Phi(x - y) - \Phi(x - \overline{y}) = G(y, x)$，故对固定的 $y \in \partial\mathbb{R}^d_+$，$x \mapsto G(x, y)$ 在 $\mathbb{R}^d_+$ 中调和，从而对 $y_1$ 求偏导后的 $x \mapsto K(x, \widetilde{y}) = \partial_{y_1} G(x, y)|_{y_1=0}$ 在 $x \in \mathbb{R}^d_+$ 上光滑且调和（也可直接求导验证 $\Delta_x K = 0$）。在任意紧子集 $E \Subset \mathbb{R}^d_+$ 上，$|D_x^\alpha K(x, \widetilde{y})| \le C_{\alpha, E}(1 + |\widetilde{y}|)^{-d}$ 对 $\widetilde{y} \in \mathbb{R}^{d-1}$ 一致可积，结合 $g$ 有界，由控制收敛定理可在积分号下任意求导，得 $u \in C^\infty(\mathbb{R}^d_+)$ 且 $\Delta u(x) = \int_{\mathbb{R}^{d-1}} \Delta_x K(x, \widetilde{y}) g(\widetilde{y})\,d\widetilde{y} = 0$。  
   又因 $K(x, \widetilde{y}) > 0$ 且 $\int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})\,d\widetilde{y} = 1$，有 $|u(x)| \le \|g\|_{L^\infty}$，故 $u$ 有界。

2. **边界极限（逼近恒等元估计）**：固定 $\widetilde{y}_0 \in \mathbb{R}^{d-1}$ 和任意 $\varepsilon > 0$。由 $g$ 连续，存在 $\delta > 0$ 使 $|\widetilde{y} - \widetilde{y}_0| < \delta \implies |g(\widetilde{y}) - g(\widetilde{y}_0)| < \varepsilon$。因 $\int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})\,d\widetilde{y} = 1$，对 $x = (x_1, \widetilde{x}) \in \mathbb{R}^d_+$ 拆分积分：
   $$\begin{aligned}
   |u(x) - g(\widetilde{y}_0)| &= \left|\int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})\bigl(g(\widetilde{y}) - g(\widetilde{y}_0)\bigr)\,d\widetilde{y}\right| \\
   &\le \int_{|\widetilde{y} - \widetilde{y}_0| < \delta} K(x, \widetilde{y}) |g(\widetilde{y}) - g(\widetilde{y}_0)|\,d\widetilde{y} + \int_{|\widetilde{y} - \widetilde{y}_0| \ge \delta} K(x, \widetilde{y}) |g(\widetilde{y}) - g(\widetilde{y}_0)|\,d\widetilde{y} \\
   &\le \varepsilon + 2\|g\|_{L^\infty} \int_{|\widetilde{y} - \widetilde{y}_0| \ge \delta} K(x, \widetilde{y})\,d\widetilde{y}.
   \end{aligned}$$
   当 $|\widetilde{x} - \widetilde{y}_0| < \delta/2$ 且 $|\widetilde{y} - \widetilde{y}_0| \ge \delta$ 时，由三角不等式 $|\widetilde{x} - \widetilde{y}| \ge |\widetilde{y} - \widetilde{y}_0| - |\widetilde{x} - \widetilde{y}_0| \ge \frac{1}{2}|\widetilde{y} - \widetilde{y}_0|$，因此
   $$\begin{aligned}
   \int_{|\widetilde{y} - \widetilde{y}_0| \ge \delta} K(x, \widetilde{y})\,d\widetilde{y} &\le \frac{2x_1}{d\alpha_d} \int_{|\widetilde{y} - \widetilde{y}_0| \ge \delta} \frac{1}{|\widetilde{x} - \widetilde{y}|^d}\,d\widetilde{y} \\
   &\le \frac{2^{d+1} x_1}{d\alpha_d} \int_{|\widetilde{y} - \widetilde{y}_0| \ge \delta} \frac{1}{|\widetilde{y} - \widetilde{y}_0|^d}\,d\widetilde{y} = C_\delta x_1 \longrightarrow 0 \qquad (x_1 \to 0^+).
   \end{aligned}$$
   （$\mathbb{R}^{d-1}$ 上球坐标体积元为 $r^{d-2}dr$，故 $\int_\delta^\infty r^{-d}\cdot r^{d-2}\,dr = \int_\delta^\infty r^{-2}\,dr = \delta^{-1} < \infty$。）由此得 $\limsup_{x \to (0, \widetilde{y}_0)} |u(x) - g(\widetilde{y}_0)| \le \varepsilon$，由 $\varepsilon$ 任意即证。

3. **唯一性**：因为半空间无界，不能直接套用有界域的最大值原理；证明需要借助后文 §4.3 的有界域唯一性（定理 4.9）与 Liouville 定理（定理 4.13），以及下方的球上泊松公式，完整证明放在 §4.3.4 Liouville 定理之后立即补齐。$\square$

---

### 情形 2：球 $\Omega = B_R(0)$

半空间用的是关于平面的反射，球面则用**球面反演**。对 $x \in \mathbb{R}^d \setminus \{0\}$，定义其关于球面 $\partial B_R(0)$ 的反演点：
$$\overline{x} := \frac{R^2}{|x|^2}x.$$
当 $x \in B_R(0) \setminus \{0\}$ 时，$|\overline{x}| = \frac{R^2}{|x|} > R$，即 $\overline{x} \notin \overline{B_R(0)}$。

**引理 4.3（阿波罗尼斯球 / 圆）**：对任意 $y \in \partial B_R(0)$（即 $|y| = R$）及 $x \in \mathbb{R}^d \setminus \{0\}$，有
$$\frac{|y - x|}{|y - \overline{x}|} = \frac{|x|}{R}, \qquad \text{即 } \left|\frac{|x|}{R}(y - \overline{x})\right| = |y - x|.$$
（在 $d = 2$ 时，$\partial B_R(0)$ 是以 $x, \overline{x}$ 为两定点的阿波罗尼斯圆。）

**证明**：直接展开平方，利用 $|y|^2 = R^2$、$\frac{|x|^2}{R^2}\overline{x} = x$ 以及 $\frac{|x|^2}{R^2}|\overline{x}|^2 = R^2$：
$$\begin{aligned}
|y - x|^2 - \frac{|x|^2}{R^2}|y - \overline{x}|^2
&= \left(1 - \frac{|x|^2}{R^2}\right)|y|^2 + |x|^2 - \frac{|x|^2|\overline{x}|^2}{R^2} - 2y\cdot\left(x - \frac{|x|^2}{R^2}\overline{x}\right) \\
&= (R^2 - |x|^2) + |x|^2 - R^2 - 0 = 0. \qquad \square
\end{aligned}$$

**构造球的格林函数**：受引理 4.3 启发，对 $x \in B_R(0) \setminus \{0\}$，定义校正函数 $\phi^x(y) := \Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right)$；对 $x = 0$，取常数 $\phi^0(y) := \Phi(R)$。于是球的格林函数为
$$G(x, y) := \begin{cases}
\Phi(y - x) - \Phi\!\left(\dfrac{|x|}{R}(y - \overline{x})\right), & x \in B_R(0)\setminus\{0\}, \\[8pt]
\Phi(y) - \Phi(R), & x = 0.
\end{cases} \tag{4.11}$$
验证校正条件（4.7）：
- 当 $x \ne 0$ 时，因 $\overline{x} \notin \overline{B_R(0)}$，$y \mapsto \Phi(y - \overline{x})$ 在 $B_R(0)$ 内调和。当 $d \ge 3$ 时 $\Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right) = \left(\frac{|x|}{R}\right)^{2-d}\Phi(y - \overline{x})$；当 $d = 2$ 时 $\Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right) = \Phi(y - \overline{x}) - \frac{1}{2\pi}\log\frac{|x|}{R}$，均在 $B_R(0)$ 内调和。
- 当 $y \in \partial B_R(0)$ 时，由引理 4.3 得 $\left|\frac{|x|}{R}(y - \overline{x})\right| = |y - x|$，故 $G(x, y) = 0$。

**计算球的泊松核**：对 $x \in B_R(0) \setminus \{0\}$ 与 $y \in \partial B_R(0)$，由链式法则和统一梯度公式（4.4）：
$$\begin{aligned}
\partial_{y_j} \Phi(y - x) &= -\frac{1}{d\alpha_d}\frac{y_j - x_j}{|y - x|^d}, \\
\partial_{y_j} \Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right) &= \frac{|x|}{R}\cdot\left(-\frac{1}{d\alpha_d}\right)\frac{\frac{|x|}{R}(y_j - \overline{x}_j)}{\left|\frac{|x|}{R}(y - \overline{x})\right|^d} = -\frac{1}{d\alpha_d}\frac{\frac{|x|^2}{R^2}y_j - x_j}{|y - x|^d},
\end{aligned}$$
其中用到了 $\frac{|x|^2}{R^2}\overline{x}_j = x_j$ 以及引理 4.3。在 $y \in \partial B_R(0)$ 上单位外法向量为 $\nu(y) = \frac{y}{R}$，故
$$\begin{aligned}
\frac{\partial G}{\partial\nu_y}(x, y) &= \sum_{j=1}^d \frac{y_j}{R}\bigl(\partial_{y_j}\Phi(y-x) - \partial_{y_j}\phi^x(y)\bigr) \\
&= -\frac{1}{d\alpha_d R |y - x|^d}\sum_{j=1}^d y_j\left[(y_j - x_j) - \left(\frac{|x|^2}{R^2}y_j - x_j\right)\right] \\
&= -\frac{1}{d\alpha_d R |y - x|^d}\left(1 - \frac{|x|^2}{R^2}\right)\sum_{j=1}^d y_j^2 = -\frac{R^2 - |x|^2}{d\alpha_d R |x - y|^d}.
\end{aligned}$$
当 $x = 0$ 时直接计算 $-\frac{\partial G}{\partial\nu_y}(0, y) = \frac{1}{d\alpha_d R^{d-1}}$，与上式代入 $x = 0$ 完全一致。

于是得到**球 $B_R(0)$ 的泊松核与泊松公式**：
$$K(x, y) := \frac{R^2 - |x|^2}{d\alpha_d R |x - y|^d} \qquad (x \in B_R(0),\ y \in \partial B_R(0)), \tag{4.12}$$
$$u(x) = \int_{\partial B_R(0)} K(x, y) g(y)\,dS(y) = \frac{R^2 - |x|^2}{d\alpha_d R}\int_{\partial B_R(0)} \frac{g(y)}{|x - y|^d}\,dS(y). \tag{4.13}$$

**定理（球上的泊松公式，对应 Evans 定理 15 与原讲义注 4.2）**：设 $g \in C(\partial B_R(0))$，由（4.13）定义 $u$。则 $u \in C^\infty(B_R(0)) \cap C(\overline{B_R(0)})$ 是球 $B_R(0)$ 上 Dirichlet 问题（$-\Delta u = 0$ 于 $B_R(0)$，$u = g$ 于 $\partial B_R(0)$）的唯一解。

**证明要点**：对常值函数 $u \equiv 1$ 直接应用有界区域格林表示公式（4.8）即得 $\int_{\partial B_R(0)} K(x, y)\,dS(y) = 1$（且显然 $K > 0$）。对固定的 $y \in \partial B_R(0)$，$x \mapsto K(x, y)$ 在 $B_R(0)$ 内光滑调和，故 $u \in C^\infty(B_R(0))$ 且 $\Delta u = 0$。对边界极限，任取 $y_0 \in \partial B_R(0)$ 与 $\delta > 0$，当 $|x - y_0| < \delta/2$ 时在尾部 $\partial B_R(0) \cap \{|y - y_0| \ge \delta\}$ 上有 $|x - y| \ge \delta/2$，从而
$$\int_{\partial B_R(0) \cap \{|y - y_0| \ge \delta\}} K(x, y)\,dS(y) \le \frac{R^2 - |x|^2}{d\alpha_d R (\delta/2)^d} |\partial B_R(0)| \longrightarrow 0 \qquad (x \to y_0),$$
与命题 4.4 完全相同的逼近恒等元论证即得 $\lim_{x \to y_0} u(x) = g(y_0)$。唯一性由后文定理 4.9 给出。$\square$

---

# 4.3 调和函数

若 $u \in C^2(\Omega)$ 且在开集 $\Omega \subset \mathbb{R}^d$ 上满足 $\Delta u = 0$，则称 $u$ 为 $\Omega$ 中的**调和函数（harmonic function）**。

## 4.3.1 平均值性质与自动光滑性

**定理 4.6（平均值性质及其逆命题）**：设 $u \in C^2(\Omega)$。则 $u$ 在 $\Omega$ 中调和，当且仅当对任意满足 $\overline{B_r(x)} \subset \Omega$ 的球，有
$$u(x) = \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS = \frac{1}{|B_r(x)|}\int_{B_r(x)} u\,dy. \tag{4.14}$$

**证明**：
1. **（$\Rightarrow$）设 $\Delta u = 0$**。固定 $x \in \Omega$，对 $0 < r < \operatorname{dist}(x, \partial\Omega)$ 定义球面平均函数
   $$\phi(r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(y)\,dS(y) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} u(x + r\omega)\,dS(\omega).$$
   对 $r$ 求导，并用散度定理（注意对变量 $\omega$ 求散度时由链式法则多出一个因子 $r$）：
   $$\begin{aligned}
   \phi'(r) &= \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} \nabla u(x + r\omega)\cdot\omega\,dS(\omega) \\
   &= \frac{1}{|\partial B_1(0)|}\int_{B_1(0)} \operatorname{div}_\omega\bigl(\nabla u(x + r\omega)\bigr)\,d\omega \\
   &= \frac{r}{d\alpha_d}\int_{B_1(0)} \Delta u(x + r\omega)\,d\omega = \frac{r}{d}\cdot\frac{1}{|B_r(x)|}\int_{B_r(x)} \Delta u(y)\,dy = 0.
   \end{aligned}$$
   故 $\phi(r)$ 为常数。由 $u$ 在 $x$ 处连续，$\phi(r) = \lim_{s \to 0^+} \phi(s) = u(x)$，证得第一个等号。  
   对第二个等号，用球坐标公式：
   $$\int_{B_r(x)} u(y)\,dy = \int_0^r \left(\int_{\partial B_s(x)} u\,dS\right)ds = \int_0^r u(x)\cdot d\alpha_d s^{d-1}\,ds = \alpha_d r^d u(x) = |B_r(x)| u(x).$$
2. **（$\Leftarrow$）若 $u \in C^2(\Omega)$ 满足球面平均值性质（4.14）**：反设存在 $x \in \Omega$ 使 $\Delta u(x) \ne 0$，不妨设 $\Delta u(x) > 0$。由连续性，存在 $r > 0$ 使 $\Delta u > 0$ 于 $\overline{B_r(x)} \subset \Omega$，于是上面的恒等式给出 $0 = \phi'(r) = \frac{r}{d|B_r(x)|}\int_{B_r(x)} \Delta u\,dy > 0$，矛盾。$\square$

进一步地，在逆命题中**甚至不需要假设 $u \in C^2(\Omega)$**——连续性加上平均值性质就足以强迫 $u$ 无穷次可微！

**命题 4.7（自动光滑性）**：若 $u \in C(\Omega)$ 对任意 $\overline{B_r(x)} \subset \Omega$ 满足球面平均值性质 $u(x) = \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS$，则 $u \in C^\infty(\Omega)$ 且在 $\Omega$ 中调和。特别地，**任意调和函数自动属于 $C^\infty(\Omega)$**。

**证明**：构造标准径向对称磨光核 $\eta \in C_c^\infty(\mathbb{R}^d)$，满足 $\eta \ge 0$、$\operatorname{supp}\eta \subset B_1(0)$ 且 $\int_{B_1(0)} \eta(y)\,dy = 1$；例如
$$\eta(y) := \begin{cases}
c\exp\!\left(\dfrac{1}{|y|^2 - 1}\right), & |y| < 1, \\
0, & |y| \ge 1,
\end{cases}$$
选取 $c > 0$ 使积分为 $1$。对 $\varepsilon > 0$，令 $\eta_\varepsilon(y) := \varepsilon^{-d}\eta(y/\varepsilon)$，并在缩小的区域 $\Omega_\varepsilon := \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) > \varepsilon\}$ 上定义卷积 $u_\varepsilon(x) := (u * \eta_\varepsilon)(x)$。因为 $\eta_\varepsilon \in C_c^\infty(B_\varepsilon(0))$，求导可全部作用在 $\eta_\varepsilon$ 上，故 $u_\varepsilon \in C^\infty(\Omega_\varepsilon)$。

另一方面，因为 $\eta_\varepsilon$ 径向对称（记 $\eta_\varepsilon(y) = \widetilde{\eta}_\varepsilon(|y|)$），在球坐标下利用 $u$ 的球面平均值性质：
$$\begin{aligned}
u_\varepsilon(x) &= \int_{B_\varepsilon(0)} u(x - y)\eta_\varepsilon(y)\,dy = \int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)\left(\int_{\partial B_r(0)} u(x - y)\,dS(y)\right)dr \\
&= \int_0^\varepsilon \widetilde{\eta}_\varepsilon(r) |\partial B_r(0)| u(x)\,dr = u(x)\int_{B_\varepsilon(0)} \eta_\varepsilon(y)\,dy = u(x).
\end{aligned}$$
因此对任意 $\varepsilon > 0$，$u = u_\varepsilon \in C^\infty(\Omega_\varepsilon)$，从而 $u \in C^\infty(\Omega)$。再由定理 4.6 的逆命题，即知 $u$ 调和。$\square$

---

## 4.3.2 最大值原理与唯一性

**注 4.3（连通性回忆）**：称开集 $\Omega$ 连通，是指若 $\Omega = A \cup B$，其中 $A, B$ 是 $\Omega$ 中互不相交的相对开集，则必有 $A = \varnothing$ 或 $B = \varnothing$（等价地，既开又闭的子集只能是 $\varnothing$ 或 $\Omega$）。

**定理 4.8（调和函数的最大值原理）**：设 $\Omega \subset \mathbb{R}^d$ 是有界开集，$u \in C^2(\Omega) \cap C(\overline{\Omega})$ 在 $\Omega$ 中调和，则：
1. **（弱最大值原理）** $\displaystyle\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$；
2. **（强最大值原理）** 若 $\Omega$ 连通，且存在内点 $x_0 \in \Omega$ 使得 $u(x_0) = \max_{\overline{\Omega}} u$，则 $u$ 在 $\Omega$ 中为常数。

（将 $u$ 换为 $-u$，立得对应的弱/强最小值原理。）

**证明**：
- **先证（2）**：令 $M := \max_{\overline{\Omega}} u$，考虑集合 $A := \{x \in \Omega : u(x) = M\}$。由假设 $x_0 \in A$，故 $A \ne \varnothing$。因 $u$ 连续，$A$ 在 $\Omega$ 中相对闭。另一方面，对任意 $x \in A$ 与满足 $\overline{B_r(x)} \subset \Omega$ 的球，平均值性质给出
  $$M = u(x) = \frac{1}{|B_r(x)|}\int_{B_r(x)} u(y)\,dy \le M.$$
  由于 $u \le M$ 且连续，等号成立迫使 $u(y) = M$ 对所有 $y \in B_r(x)$ 成立，即 $B_r(x) \subset A$。故 $A$ 在 $\Omega$ 中开。由 $\Omega$ 连通，必有 $A = \Omega$，即 $u \equiv M$。
- **再推（1）**：因 $\overline{\Omega}$ 紧致且 $u$ 连续，$u$ 在某点 $x_0 \in \overline{\Omega}$ 取得最大值 $M$。若 $x_0 \in \partial\Omega$ 则结论成立；若 $x_0 \in \Omega$，在 $x_0$ 所在的连通分支 $\Omega_0 \subset \Omega$ 上应用（2）知 $u \equiv M$ 于 $\Omega_0$，由连续性在 $\partial\Omega_0 \subset \partial\Omega$ 上也取值为 $M$，故 $\max_{\partial\Omega} u = M$。$\square$

**定理 4.9（有界域泊松方程解的唯一性）**：设 $\Omega$ 为有界开集。若边值问题
$$-\Delta u = f \quad (\text{于 }\Omega), \qquad u = g \quad (\text{于 }\partial\Omega)$$
在 $C^2(\Omega) \cap C(\overline{\Omega})$ 中存在解，则解唯一。

**证明**：若 $u_1, u_2$ 均为解，则 $w := u_1 - u_2$ 在 $\Omega$ 中调和且 $w|_{\partial\Omega} = 0$。对 $\pm w$ 应用定理 4.8（1）即得 $w \equiv 0$。$\square$

弱最大值原理并不依赖平均值性质，它本质上来自微积分极值条件，因此可以推广到含非负零阶项的椭圆算子（这里把原讲义中重复出现的命题 4.10 与引理 4.19 合并为一个干净定理，并修正原讲义命题 4.10 证明中的符号错误）：

**命题 4.10 / 引理 4.19（含零阶项椭圆算子的弱最大值原理）**：设 $\Omega \subset \mathbb{R}^d$ 为有界开集，令
$$(Lu)(x) := -\Delta u(x) + c(x)u(x),$$
其中 $c \in C(\Omega)$ 且 $c \ge 0$。若 $u \in C^2(\Omega) \cap C(\overline{\Omega})$ 满足 $Lu \le 0$ 于 $\Omega$，则
$$\max_{\overline{\Omega}} u \le \max_{\partial\Omega} u^+, \qquad u^+ := \max(u, 0). \tag{4.15}$$

**证明**：
- **先处理严格不等式 $Lu < 0$**：令 $x_0 \in \overline{\Omega}$ 是 $u$ 的最大值点。若 $x_0 \in \partial\Omega$ 或 $u(x_0) \le 0$，则（4.15）显然成立。若 $x_0 \in \Omega$ 且 $u(x_0) > 0$，由内点极大值条件，$\operatorname{Hess} u(x_0)$ 半负定，故 $-\Delta u(x_0) = -\operatorname{tr}(\operatorname{Hess} u(x_0)) \ge 0$；又 $c(x_0) \ge 0,\ u(x_0) > 0$，得 $Lu(x_0) = -\Delta u(x_0) + c(x_0)u(x_0) \ge 0$，与 $Lu < 0$ 矛盾。
- **再处理一般情形 $Lu \le 0$（两种等价方法，任选其一）**：
  - *方法一（直接归约到 $c \equiv 0$，Evans 做法）*：记 $V := \{x \in \Omega : u(x) > 0\}$。若 $V = \varnothing$ 则结论平凡；若 $V \ne \varnothing$，在 $V$ 上有 $-\Delta u = Lu - cu \le 0$（且 $\partial V$ 上 $u \le \max_{\partial\Omega} u^+$）。对 $v_\varepsilon(x) := u(x) + \varepsilon|x|^2$（$\varepsilon > 0$）在 $V$ 上有 $-\Delta v_\varepsilon = -\Delta u - 2d\varepsilon < 0$，由上一步（取 $c \equiv 0$）得 $\max_{\overline{V}} v_\varepsilon = \max_{\partial V} v_\varepsilon$；令 $\varepsilon \to 0^+$ 即得 $\max_{\overline{V}} u = \max_{\partial V} u \le \max_{\partial\Omega} u^+$。
  - *方法二（指数扰动直接用于 $L$）*：取足够大的常数 $M$ 使 $\Omega$ 上恒有 $e^{x_1} - M \le 0$，令 $u_\varepsilon(x) := u(x) + \varepsilon(e^{x_1} - M)$（$\varepsilon > 0$）。因为 $c \ge 0$ 且 $e^{x_1} - M \le 0$，有
    $$Lu_\varepsilon = Lu - \varepsilon e^{x_1} + c(x)\varepsilon(e^{x_1} - M) < 0.$$
    由严格情形得 $\max_{\overline{\Omega}} u_\varepsilon \le \max_{\partial\Omega} u_\varepsilon^+$，令 $\varepsilon \to 0^+$ 一致收敛即得（4.15）。$\square$

*(注：在方法二里如果直接写 $u - \varepsilon|x|^2$，则 $-\Delta(-\varepsilon|x|^2) = +2d\varepsilon > 0$，符号正好相反；如果写 $u + \varepsilon|x|^2$，则 $+c(x)\varepsilon|x|^2 \ge 0$ 在 $c$ 很大时会抵消 $-2d\varepsilon$。所以要么像方法一那样先限制到 $V=\{u>0\}$ 消掉 $c$，要么像方法二那样让扰动项同时满足 $-\Delta w < 0$ 且 $w \le 0$。)*

---

## 4.3.3 对比：热方程的平均值性质

热方程 $u_t - \Delta u = 0$ 也存在平均值公式（并由此推出抛物强最大值原理），但欧氏球面不再适用。观察到拉普拉斯方程里的球面 $\partial B_r(x)$ 恰好是基本解 $\Phi(x-y)$ 的**等值面**，受此启发，在热方程里用**热核**
$$G(t, x) := \frac{1}{(4\pi t)^{d/2}} \exp\!\left(-\frac{|x|^2}{4t}\right) \qquad (t > 0,\ x \in \mathbb{R}^d)$$
的等值面定义时空中的**热球（heat ball）**：
$$E(t, x; r) := \left\{(s, y) \in \mathbb{R}^{d+1} : s \le t,\ G(t-s, x-y) \ge \frac{1}{r^d}\right\}.$$
记抛物柱体 $\Omega_T := \Omega \times (0, T]$。点 $(t, x)$ 位于热球 $E(t, x; r)$ 的顶部中心，且热球完全落在 $s \le t$ 的过去时间里。

**定理 4.11（热方程的平均值公式，Evans §2.3.2 定理 3）**：设 $u \in C^{1,2}(\Omega_T)$ 满足热方程 $u_t = \Delta u$ 于 $\Omega_T$。则对任意满足 $E(t, x; r) \subset \Omega_T$ 的热球，有
$$u(t, x) = \frac{1}{4r^d}\iint_{E(t, x; r)} u(s, y)\frac{|x - y|^2}{(t - s)^2}\,dy\,ds.$$

**说明与证明思路**：
- 右端积分只涉及 $s \le t$ 时刻的取值，反映热传导的**因果性**（当前温度只受过去影响，不受未来影响）。
- 完整证明见 Evans §2.3.2 定理 3，其核心骨架与定理 4.6 一致：平移至 $(t, x) = (0, 0)$，令 $\phi(r) := \frac{1}{r^d}\iint_{E(0,0;r)} u(s,y)\frac{|y|^2}{s^2}\,dy\,ds$，作抛物缩放 $(s, y) \mapsto (r^2 s, r y)$ 后对 $r$ 求导；再引入在边界 $\partial E(0,0;r)\setminus\{(0,0)\}$ 上恰好为零的辅助函数 $\psi(s,y) := -\frac{d}{2}\log(-4\pi s) + \frac{|y|^2}{4s} + d\log r$ 做分部积分，利用 $u_s = \Delta u$ 证得 $\phi'(r) = 0$，最后由缩放极限与归一化常数的计算 $\iint_{E(0,0;1)} \frac{|y|^2}{s^2}\,dy\,ds = 4$ 得出结论。

---

## 4.3.4 导数的局部估计、解析性、Liouville 定理与 Harnack 不等式

### 一、导数的局部估计

由平均值性质可知 $|u(x_0)| \le \frac{1}{|B_r(x_0)|}\|u\|_{L^1(B_r(x_0))}$。因为调和函数的各阶偏导数依然调和，将平均值性质与散度定理反复套用在同一组同心缩小的球上，就能把任意阶导数的逐点模长都用函数本身的 $L^1$ 范数控制住。

**定理 4.12（调和函数导数的局部估计）**：设 $u$ 在 $\Omega \subset \mathbb{R}^d$ 中调和。则对所有满足 $B_r(x_0) \subset \Omega$ 的球以及任意阶数为 $|\alpha| = k$ 的多重指标 $\alpha$，有
$$|D^\alpha u(x_0)| \le \frac{c_k}{r^{d+k}}\|u\|_{L^1(B_r(x_0))}, \tag{4.16}$$
其中
$$c_0 = \frac{1}{\alpha_d}, \qquad c_k = \frac{(2^{d+1}dk)^k}{\alpha_d} \quad (k \ge 1).$$

**证明**：对 $k$ 归纳。$k = 0$ 直接由实心球平均值性质（4.14）得到（因 $|B_r(x_0)| = \alpha_d r^d$）。

- **关键一步（任意调和函数的一阶导数用球面 $L^\infty$ 控制）**：设 $v$ 在 $\Omega$ 中调和，对任意 $B_s(x_0) \subset \Omega$，因 $\partial_{x_j} v$ 也调和，由实心球平均值性质和散度定理得
  $$|\partial_{x_j} v(x_0)| = \frac{1}{|B_s(x_0)|}\left|\int_{B_s(x_0)} \partial_{x_j} v\,dx\right| = \frac{1}{|B_s(x_0)|}\left|\int_{\partial B_s(x_0)} v\,\nu_j\,dS\right| \le \frac{|\partial B_s(x_0)|}{|B_s(x_0)|}\|v\|_{L^\infty(\partial B_s(x_0))} = \frac{d}{s}\|v\|_{L^\infty(\partial B_s(x_0))}. \tag{4.17}$$
- **$k = 1$ 的验证**：在（4.17）中取 $v = u$、$s = r/2$。对任意 $x \in \partial B_{r/2}(x_0)$，有 $B_{r/2}(x) \subset B_r(x_0) \subset \Omega$，由 $k = 0$ 情形得
  $$|u(x)| \le \frac{1}{\alpha_d (r/2)^d}\|u\|_{L^1(B_{r/2}(x))} \le \frac{2^d}{\alpha_d r^d}\|u\|_{L^1(B_r(x_0))}.$$
  代入（4.17）得 $|\partial_{x_j} u(x_0)| \le \frac{2d}{r}\cdot\frac{2^d}{\alpha_d r^d}\|u\|_{L^1(B_r(x_0))} = \frac{2^{d+1}d}{\alpha_d r^{d+1}}\|u\|_{L^1(B_r(x_0))}$，即 $k=1$ 成立。
- **归纳步（$k \ge 2$）**：设估计对阶数为 $k-1$ 成立。写 $D^\alpha u = \partial_{x_j}(D^\beta u)$（$|\beta| = k-1$）。对 $v = D^\beta u$ 在半径 $s \in (0, r)$ 上用（4.17）；对任意 $x \in \partial B_s(x_0)$，有 $B_{r-s}(x) \subset B_r(x_0) \subset \Omega$，由归纳假设得
  $$|D^\beta u(x)| \le \frac{c_{k-1}}{(r - s)^{d+k-1}}\|u\|_{L^1(B_r(x_0))}.$$
  于是
  $$|D^\alpha u(x_0)| \le \frac{d \cdot c_{k-1}}{s(r - s)^{d+k-1}}\|u\|_{L^1(B_r(x_0))}.$$
  为近似最大化分母 $s(r-s)^{d+k-1}$，取 $s = \frac{r}{k}$、$r - s = \frac{k-1}{k}r$，代入 $c_{k-1}$ 计算系数：
  $$\begin{aligned}
  \frac{d\cdot c_{k-1}}{(r/k)\bigl(\frac{k-1}{k}r\bigr)^{d+k-1}}
  &= \frac{dk \cdot (2^{d+1}d(k-1))^{k-1}}{\alpha_d r^{d+k}} \cdot \left(\frac{k}{k-1}\right)^{d+k-1} \\
  &= \frac{2^{(d+1)(k-1)} d^k k^k}{\alpha_d r^{d+k}}\cdot\left(\frac{k}{k-1}\right)^d.
  \end{aligned}$$
  因为 $k \ge 2$ 时 $\frac{k}{k-1} \le 2$，故 $\left(\frac{k}{k-1}\right)^d \le 2^d < 2^{d+1}$，因此上式严格小于 $\frac{(2^{d+1}dk)^k}{\alpha_d r^{d+k}} = \frac{c_k}{r^{d+k}}$，归纳完成。$\square$

---

### 二、定理 4.12 的三个核心应用

#### 应用 1：调和函数的实解析性

注意：证明一个 $C^\infty$ 函数在 $x_0$ 附近解析，不仅要证明其 Taylor 级数收敛，还必须证明 **Taylor 余项 $R_N(x) \to 0$**（因此需要对 $D^\alpha u$ 在 $x_0$ 的整个邻域上做一致界）。

**定理（实解析性，Evans 定理 10）**：若 $u$ 在 $\Omega$ 中调和，则 $u$ 在 $\Omega$ 中实解析（即对每个 $x_0 \in \Omega$，$u$ 在 $x_0$ 的某个邻域内等于其 Taylor 级数的和）。

**证明**：固定 $x_0 \in \Omega$，令 $r := \frac{1}{4}\operatorname{dist}(x_0, \partial\Omega) > 0$，记 $M := \frac{1}{\alpha_d r^d}\|u\|_{L^1(B_{2r}(x_0))} < \infty$。对任意 $x \in B_r(x_0)$，均有 $B_r(x) \subset B_{2r}(x_0) \subset \Omega$，故由定理 4.12 得一致估计：
$$\|D^\alpha u\|_{L^\infty(B_r(x_0))} \le M\left(\frac{2^{d+1}d}{r}\right)^{|\alpha|} |\alpha|^{|\alpha|}.$$
利用两个初等不等式把 $|\alpha|^{|\alpha|}$ 换成 $\alpha!$：
1. 由 $e^k = \sum_{m=0}^\infty \frac{k^m}{m!} > \frac{k^k}{k!}$，有 $k^k < e^k k!$，即 $|\alpha|^{|\alpha|} \le e^{|\alpha|}|\alpha|!$；
2. 由多项式定理 $d^k = (1 + \cdots + 1)^k = \sum_{|\alpha|=k}\frac{k!}{\alpha!}$，每一项都满足 $\frac{|\alpha|!}{\alpha!} \le d^{|\alpha|}$，即 $|\alpha|! \le d^{|\alpha|}\alpha!$。

合并得一致导数界：
$$\|D^\alpha u\|_{L^\infty(B_r(x_0))} \le M\left(\frac{2^{d+1}d^2 e}{r}\right)^{|\alpha|} \alpha!. \tag{4.18}$$
对一元函数 $g(\tau) := u\bigl(x_0 + \tau(x - x_0)\bigr)$ 在 $\tau = 0$ 处做 $N$ 阶带 Lagrange 余项的 Taylor 展开并在 $\tau = 1$ 取值，得到 $u$ 的 $N$ 阶余项：
$$R_N(x) := u(x) - \sum_{k=0}^{N-1}\sum_{|\alpha|=k} \frac{D^\alpha u(x_0)}{\alpha!}(x - x_0)^\alpha = \sum_{|\alpha|=N}\frac{D^\alpha u\bigl(x_0 + \theta(x - x_0)\bigr)}{\alpha!}(x - x_0)^\alpha$$
（对某个 $\theta \in [0, 1]$）。当 $|x - x_0| < \rho := \frac{r}{2^{d+2}d^3 e}$ 时（显然 $\rho < r$，故中值点落在 $B_r(x_0)$ 内），代入（4.18）并注意到阶数为 $N$ 的多重指标个数不超过 $d^N$：
$$|R_N(x)| \le \sum_{|\alpha|=N} M\left(\frac{2^{d+1}d^2 e}{r}\right)^N \left(\frac{r}{2^{d+2}d^3 e}\right)^N \le M d^N \cdot \frac{1}{(2d)^N} = \frac{M}{2^N} \longrightarrow 0 \qquad (N \to \infty).$$
因此 $u$ 在 $B_\rho(x_0)$ 内等于其绝对收敛的 Taylor 幂级数。$\square$

#### 应用 2：Liouville 定理（兼补证半空间有界解唯一性）

**定理 4.13（Liouville 定理）**：若 $u$ 在全空间 $\mathbb{R}^d$ 中调和且有界，则 $u$ 为常数。

**证明**：对任意 $x_0 \in \mathbb{R}^d$ 和任意 $r > 0$，由定理 4.12（$k = 1$）：
$$|\nabla u(x_0)| \le \sqrt{d}\max_{1 \le j \le d}|\partial_{x_j} u(x_0)| \le \frac{\sqrt{d}\, c_1}{r^{d+1}}\|u\|_{L^1(B_r(x_0))} \le \frac{\sqrt{d}\, c_1 \alpha_d}{r}\|u\|_{L^\infty(\mathbb{R}^d)} \longrightarrow 0 \qquad (r \to \infty).$$
故 $\nabla u \equiv 0$ 于 $\mathbb{R}^d$，因此 $u$ 为常数。$\square$

**补证命题 4.4（3）（半空间有界调和解的唯一性，Schwarz 反射法）**：设 $w \in C^2(\mathbb{R}^d_+) \cap C(\overline{\mathbb{R}^d_+})$ 是有界调和函数且 $w(0, \widetilde{x}) = 0$。作关于 $\{x_1 = 0\}$ 的奇延拓：
$$\widetilde{w}(x_1, \widetilde{x}) := \begin{cases} w(x_1, \widetilde{x}), & x_1 > 0, \\ 0, & x_1 = 0, \\ -w(-x_1, \widetilde{x}), & x_1 < 0. \end{cases}$$
显然 $\widetilde{w} \in C(\mathbb{R}^d)$ 有界且在 $\{x_1 \ne 0\}$ 上调和。为证 $\widetilde{w}$ 在超平面 $\{x_1 = 0\}$ 上也调和，任取边界点 $x_0 = (0, \widetilde{x}_0)$ 与球 $B_r(x_0)$，用球上泊松公式（4.13）以边界值 $\widetilde{w}|_{\partial B_r(x_0)}$ 构造 $B_r(x_0)$ 上的调和函数 $v$。由于边界数据 $\widetilde{w}$ 关于 $x_1 \mapsto -x_1$ 为奇函数，而球泊松核关于该反射对称，故 $v$ 也关于 $x_1$ 为奇函数，从而 $v = 0$ 于平面 $\{x_1 = 0\} \cap B_r(x_0)$。于是在有界半圆球 $B_r^+(x_0) := B_r(x_0) \cap \{x_1 > 0\}$ 上，$v$ 与 $w$ 均调和且在整个边界 $\partial B_r^+(x_0)$ 上取值相等；由有界域唯一性（定理 4.9）得 $v \equiv w$ 于 $B_r^+(x_0)$，再由奇对称性得 $v \equiv \widetilde{w}$ 于整个 $B_r(x_0)$。故 $\widetilde{w}$ 在全空间 $\mathbb{R}^d$ 调和且有界；由 Liouville 定理 4.13，$\widetilde{w}$ 为常数，结合 $\widetilde{w}(0, \widetilde{x}) = 0$ 得 $w \equiv 0$。$\square$

#### 应用 3：全空间泊松方程有界解的完整刻画

**命题 4.14**：设 $f \in C_c^2(\mathbb{R}^d)$ 且 $d \ge 3$。则方程 $-\Delta u = f$ 于 $\mathbb{R}^d$ 的全部有界 $C^2$ 解恰为
$$u(x) = (\Phi * f)(x) + c,$$
其中 $c \in \mathbb{R}$ 为任意常数。

**证明**：当 $d \ge 3$ 时，$\Phi(x) = c_d|x|^{2-d}$ 在 $|x| \to \infty$ 时趋于 $0$，且 $f$ 具紧支集，故 $u_0 := \Phi * f$ 在 $\mathbb{R}^d$ 上有界，且由定理 4.1 满足 $-\Delta u_0 = f$。若 $u$ 是任意另一有界解，则 $v := u - u_0$ 在 $\mathbb{R}^d$ 上调和且有界，由定理 4.13 知 $v \equiv c$ 为常数。$\square$

*(注：$d = 2$ 时基本解 $\Phi(x) = -\frac{1}{2\pi}\log|x|$ 在 $|x|\to\infty$ 时发散，因此 $\Phi * f$ 未必有界——事实上若 $\int_{\mathbb{R}^2} f \ne 0$，则 $(\Phi * f)(x) \sim -\frac{1}{2\pi}\left(\int f\right)\log|x|$ 无界。)*

---

### 三、Harnack 不等式

**定理 4.15（Harnack 不等式）**：设 $u \ge 0$ 在 $\Omega \subset \mathbb{R}^d$ 中调和，$V \Subset \Omega$（即 $V \subset \overline{V} \subset \Omega$ 且 $\overline{V}$ 紧致）是连通开集。则存在仅依赖于 $V$（与 $\Omega$、$d$）的常数 $C = C(V) \ge 1$，与具体函数 $u$ 无关，使得
$$\sup_V u \le C \inf_V u.$$
（等价地，对所有 $x, y \in V$ 都有 $\frac{1}{C} u(y) \le u(x) \le C u(y)$：非负调和函数在紧连通子集上各点取值彼此可比。）

**证明**：令 $r := \frac{1}{4}\operatorname{dist}(V, \partial\Omega) > 0$。对任意满足 $\operatorname{dist}(p, \partial\Omega) > 2r$、$\operatorname{dist}(q, \partial\Omega) > 2r$ 且 $|p - q| \le r$ 的两点 $p, q \in \Omega$，有 $B_r(q) \subset B_{2r}(p) \subset \Omega$。由于 $u \ge 0$，由实心球平均值性质得
$$u(p) = \frac{1}{|B_{2r}(p)|}\int_{B_{2r}(p)} u(z)\,dz = \frac{1}{\alpha_d (2r)^d}\int_{B_{2r}(p)} u(z)\,dz \ge \frac{1}{2^d \alpha_d r^d}\int_{B_r(q)} u(z)\,dz = \frac{1}{2^d} u(q).$$
交换 $p, q$ 即得：只要 $\operatorname{dist}(p, \partial\Omega) > 2r$、$\operatorname{dist}(q, \partial\Omega) > 2r$ 且 $|p - q| \le r$，就有
$$2^{-d} u(q) \le u(p) \le 2^d u(q). \tag{4.19}$$

现在因为 $\overline{V}$ 紧致，可用有限个半径为 $r/2$ 的开球 $\{B_{r/2}(z_j)\}_{j=1}^N$（$z_j \in \overline{V}$）覆盖 $\overline{V}$（球内任意点到 $\partial\Omega$ 的距离至少为 $4r - r/2 = \frac{7}{2}r > 2r$）。又因为 $V$ 连通，这族球所诱导的邻接图连通（否则可将覆盖球分成两堆互不相交的并集，把 $V$ 拆成两个非空不交开集，与连通性矛盾）。从而对任意 $x, y \in V$，存在由这些球构成的不重复链 $B_{r/2}(z_{j_1}), \dots, B_{r/2}(z_{j_m})$（$m \le N$），使 $x \in B_{r/2}(z_{j_1})$、$y \in B_{r/2}(z_{j_m})$ 且相邻两球相交。令 $w_0 := x$、$w_m := y$，并对 $1 \le i \le m-1$ 任取 $w_i \in B_{r/2}(z_{j_i}) \cap B_{r/2}(z_{j_{i+1}})$，则每对相邻点 $w_{i-1}, w_i$ 同在球 $B_{r/2}(z_{j_i})$ 内，故 $|w_{i-1} - w_i| < r$ 且到 $\partial\Omega$ 距离均大于 $2r$。重复应用（4.19）共 $m \le N$ 次，即得
$$u(x) \le 2^{dN} u(y) \qquad (\forall x, y \in V).$$
取 $C = 2^{dN}$ 即证。$\square$

---

# 4.4 $L^2$ 稳定性（能量方法）

从本节起，我们考察更一般的带零阶项方程
$$-\Delta u + c(x)u = f \quad (\text{于 }\Omega), \qquad u = 0 \quad (\text{于 }\partial\Omega), \tag{4.20}$$
其中 $c(x) \ge 0$。当 $c \not\equiv 0$ 时不再有平均值性质，但**能量方法**（乘以 $u$ 分部积分）只需积分运算，直接导出 $L^2$ 先验估计。

在有界域上，能量等式直接控制的是梯度积分 $\int_\Omega |\nabla u|^2$，为了同时控制函数本身 $\int_\Omega |u|^2$，需要 **Poincaré 不等式**。下面先给出经典情形的简短自洽证明（与后文 4.8.2 定理 4.28 对应）：

**引理（经典情形的 Poincaré 不等式）**：设 $\Omega \subset \mathbb{R}^d$ 是有界开集，位于某带宽为 $L$ 的条带内（不妨设 $\Omega \subset [0, L] \times \mathbb{R}^{d-1}$）。若 $u \in C^1(\Omega) \cap C(\overline{\Omega})$ 且 $u|_{\partial\Omega} = 0$，则
$$\int_\Omega |u(x)|^2\,dx \le L^2 \int_\Omega |\nabla u(x)|^2\,dx. \tag{4.21}$$

**证明**：固定 $\widetilde{x} = (x_2, \dots, x_d) \in \mathbb{R}^{d-1}$，对任意满足 $(x_1, \widetilde{x}) \in \Omega$ 的 $x_1 \in (0, L)$，从 $x_1$ 向左沿直线首次碰到 $\partial\Omega$ 记为 $(a, \widetilde{x})$（$0 \le a < x_1$，且线段 $(a, x_1) \times \{\widetilde{x}\} \subset \Omega$、$u(a, \widetilde{x}) = 0$）。由微积分基本定理与 Cauchy–Schwarz 不等式：
$$|u(x_1, \widetilde{x})|^2 = \left|\int_a^{x_1} \partial_{x_1} u(s, \widetilde{x})\,ds\right|^2 \le (x_1 - a) \int_a^{x_1} |\partial_{x_1} u(s, \widetilde{x})|^2\,ds \le L \int_{\{s : (s, \widetilde{x}) \in \Omega\}} |\nabla u(s, \widetilde{x})|^2\,ds.$$
先对满足 $(x_1, \widetilde{x}) \in \Omega$ 的 $x_1$ 积分（右端与 $x_1$ 无关，区间总长不超过 $L$，乘出第二个因子 $L$），再对 $\widetilde{x} \in \mathbb{R}^{d-1}$ 积分，即得 $\int_\Omega |u|^2\,dx \le L^2 \int_\Omega |\nabla u|^2\,dx$。$\square$

**命题 4.16（$L^2$ 稳定性估计）**：设 $u \in C^2(\overline{\Omega})$ 满足（4.20），其中 $c \in C(\Omega)$ 满足 $c(x) \ge 0$，且 $f \in L^2(\Omega)$。（当 $\Omega$ 无界时，附加要求 $u, \nabla u \in L^2(\Omega)$ 并在无穷远衰减以保证分部积分的无穷远边界项为零。）
1. 若 $\Omega$ **有界**（$c \ge 0$），则存在仅依赖于 $\Omega$ 直径的常数 $C > 0$，使得
   $$\int_\Omega |u|^2\,dx + \int_\Omega |\nabla u|^2\,dx \le C \int_\Omega f^2\,dx. \tag{4.22}$$
2. 若进一步有 **$c(x) \ge c_0 > 0$**，则对**任意区域 $\Omega$（不必有界）**，均有
   $$\int_\Omega |\nabla u|^2\,dx + \frac{c_0}{2}\int_\Omega |u|^2\,dx \le \frac{1}{2c_0}\int_\Omega f^2\,dx. \tag{4.23}$$

**证明**：将方程（4.20）两边乘以 $u$ 并在 $\Omega$ 上积分，利用格林第一公式与 $u|_{\partial\Omega} = 0$，得**能量等式**：
$$\int_\Omega |\nabla u|^2\,dx + \int_\Omega c(x)|u|^2\,dx = \int_\Omega f u\,dx. \tag{4.24}$$
对右端应用带参数 $\varepsilon > 0$ 的 Cauchy–Young 不等式 $|fu| \le \frac{1}{2\varepsilon} f^2 + \frac{\varepsilon}{2} u^2$：

1. **有界域情形（$c \ge 0$）**：丢去非负项 $\int_\Omega c u^2 \ge 0$，结合 Poincaré 不等式（4.21）（记常数 $K = L^2$）：
   $$\int_\Omega |\nabla u|^2\,dx \le \frac{1}{2\varepsilon}\int_\Omega f^2\,dx + \frac{\varepsilon}{2}\int_\Omega |u|^2\,dx \le \frac{1}{2\varepsilon}\int_\Omega f^2\,dx + \frac{\varepsilon K}{2}\int_\Omega |\nabla u|^2\,dx.$$
   取 $\varepsilon = \frac{1}{K}$，使右端第二项系数为 $\frac{1}{2}$ 并移到左端，得 $\int_\Omega |\nabla u|^2\,dx \le K \int_\Omega f^2\,dx$。再次代入 Poincaré 不等式 $\int_\Omega |u|^2 \le K\int_\Omega |\nabla u|^2$，即得（4.22），其中可取 $C = K(K + 1)$。
2. **$c(x) \ge c_0 > 0$ 情形（无需有界与 Poincaré）**：直接由（4.24）得
   $$\int_\Omega |\nabla u|^2\,dx + c_0\int_\Omega |u|^2\,dx \le \frac{1}{2\varepsilon}\int_\Omega f^2\,dx + \frac{\varepsilon}{2}\int_\Omega |u|^2\,dx.$$
   取 $\varepsilon = c_0$ 并将 $\frac{c_0}{2}\int_\Omega |u|^2$ 移到左端，直接得到（4.23）。$\square$

*(注：因为方程线性，若 $u_1, u_2$ 对应同一边界数据 $g$ 和不同右端项 $f_1, f_2$，对差 $w = u_1 - u_2$ 应用命题 4.16 即得解在 $H^1/L^2$ 意义下对右端项 $f$ 的连续依赖性，以及 $f_1 = f_2$ 时的唯一性。)*

---

# 4.5 $L^\infty$ 稳定性（比较原理与屏障函数）

能量方法给出的是积分意义下的 $L^2$ 估计；若要得到逐点的 $L^\infty$ 估计（同时处理非齐次边界值 $g$），则利用 §4.3.2 已经建立的弱最大值原理（命题 4.10 / 引理 4.19）。

整个本节固定有界开集 $\Omega \subset \mathbb{R}^d$ 与算子 $Lu := -\Delta u + c(x)u$，其中 $c \in C(\Omega)$ 且 $c \ge 0$。

**引理 4.18（比较原理）**：设 $u, v \in C^2(\Omega) \cap C(\overline{\Omega})$ 满足 $Lu \le Lv$ 于 $\Omega$，且 $u \le v$ 于 $\partial\Omega$。则 $u \le v$ 于 $\overline{\Omega}$。

**证明**：令 $w := u - v$，则 $Lw \le 0$ 于 $\Omega$ 且 $w \le 0$ 于 $\partial\Omega$（从而 $w^+|_{\partial\Omega} = 0$）。由命题 4.10 / 引理 4.19 得 $\max_{\overline{\Omega}} w \le \max_{\partial\Omega} w^+ = 0$，即 $u \le v$ 于 $\overline{\Omega}$。$\square$

利用比较原理证明 $L^\infty$ 估计的核心思路非常直接：**只需构造一个显式的“屏障函数（barrier function）” $w \ge 0$，使它在区域内部压住源项（$Lw \ge |f|$），在边界压住边值（$w|_{\partial\Omega} \ge |g|$）**，则比较原理立刻给出 $-w \le u \le w$。

**定理 4.17（$L^\infty$ 稳定性估计）**：设 $\Omega \subset \mathbb{R}^d$ 是有界开集，$u \in C^2(\Omega) \cap C(\overline{\Omega})$ 满足
$$-\Delta u + c(x)u = f(x) \quad (\text{于 }\Omega), \qquad u(x) = g(x) \quad (\text{于 }\partial\Omega),$$
其中 $c \ge 0$，且 $f$ 在 $\Omega$ 上有界。则存在仅依赖于 $\Omega$ 直径的常数 $C > 0$，使得
$$\max_{\overline{\Omega}} |u| \le C\left(\sup_\Omega |f| + \max_{\partial\Omega} |g|\right). \tag{4.25}$$

**证明**：记 $G := \max_{\partial\Omega} |g|$，$F := \sup_\Omega |f|$。因 $\Omega$ 有界，平移后不妨设 $\Omega \subset [-L, L] \times \mathbb{R}^{d-1}$（例如 $L = \frac{1}{2}\operatorname{diam}(\Omega)$）。构造二次屏障函数：
$$w(x) := G + \frac{F}{2}(L^2 - x_1^2).$$
逐项验证：
1. 在 $\overline{\Omega}$ 上因 $|x_1| \le L$，有 $L^2 - x_1^2 \ge 0$，故 $w(x) \ge G \ge 0$；特别地，在 $\partial\Omega$ 上有 $w \ge G \ge \pm g$。
2. 在 $\Omega$ 内直接计算 $-\Delta w = -\partial_{x_1}^2\bigl(\frac{F}{2}(L^2 - x_1^2)\bigr) = F$，又因 $c \ge 0$ 且 $w \ge 0$，故
   $$Lw = -\Delta w + cw = F + cw \ge F \ge \pm f.$$

分别对 $u$ 与 $w$、以及 $-u$ 与 $w$ 应用比较原理（引理 4.18），立即得 $u \le w$ 且 $-u \le w$ 于 $\overline{\Omega}$，因此
$$\max_{\overline{\Omega}} |u| \le \max_{\overline{\Omega}} w \le G + \frac{L^2}{2} F \le \max\!\left(1, \frac{L^2}{2}\right)\left(\sup_\Omega |f| + \max_{\partial\Omega} |g|\right). \qquad \square$$

*(注：若在算子中进一步加入一阶漂移项 $Lu = -\Delta u + b(x)\cdot\nabla u + c(x)u$，二次函数 $L^2 - x_1^2$ 的一阶导数 $-2x_1$ 在 $|b|$ 较大时可能抵消 $-\Delta w = 2$；此时只需把二次项换成指数屏障 $w(x) = G + F(M - \lambda e^{\mu x_1})$，取 $\mu$ 足够大以使 $\mu^2 - \|b\|_{L^\infty}\mu > 0$、再取 $\lambda$ 与 $M$ 使 $Lw \ge F$ 且 $M - \lambda e^{\mu x_1} \ge 0$（对无一阶项的 $L = -\Delta + c$ 取 $\mu = 1,\ \lambda = e^L,\ M = e^{2L}$ 也能给出常数 $e^{2L}$，但对无一阶项情形上面的二次屏障常数 $\frac{L^2}{2}$ 更紧且更直接）。)*

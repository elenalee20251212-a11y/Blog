---
title: Honor PDE 课程讲义 - 3.2 全空间上的热方程与傅里叶变换（至 3.2.4）
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 4
---

# 3.2 全空间上的热方程与傅里叶变换

本节将说明如何使用傅里叶变换求解全空间上的热方程。另见 [6, 第 3.1.1 节]、[1, 第 4.3.1.a 节] 以及第 3.2.7 节。

回忆，算子 $\Delta$ 作用在函数上是一个线性算子：$$\Delta(\alpha f+\beta g)=\alpha\Delta f+\beta\Delta g，\qquad\forall f,g\in D(\Delta)。$$将热方程 $\partial_tu=\Delta u$ 与常系数线性常微分方程组进行比较：$$\dot x(t)=Ax(t)，\qquad A\in\mathbb R^{d\times d}。\tag{3.3}$$假设矩阵 $A$ 可以对角化：$$A=P^{-1}\Lambda P，\qquad P\in O(d)，\qquad\Lambda=\operatorname{diag}\{\lambda_1,\ldots,\lambda_d\}。$$那么 $y(t)=Px(t)$ 满足 $\dot y(t)=\Lambda y(t)$，其解为$$y(t)=\bigl(e^{\lambda_1t}y_1(0),\ldots,e^{\lambda_dt}y_d(0)\bigr)^{T}。$$对于热方程，拉普拉斯算子 $\Delta$ 可以由傅里叶变换 $F$ 及其逆 $F^{-1}$ 对角化。

**定义 3.2**：设 $f\in L^1(\mathbb R^d)$。它的傅里叶变换（Fourier transform）$\widehat f=Ff$ 与逆傅里叶变换（inverse Fourier transform）$\check f=F^{-1}f$ 定义为$$\widehat f(\xi)=\int_{\mathbb R^d}e^{-2\pi i\xi\cdot x}f(x)\,dx， \qquad \check f(\xi)=\int_{\mathbb R^d}e^{2\pi i\xi\cdot x}f(x)\,dx。$$

## 3.2.1 傅里叶变换的性质

**线性性**：$$(\alpha f+\beta g)^{\wedge}=\alpha\widehat f+\beta\widehat g，\qquad\forall f,g\in L^1(\mathbb R^d),\ \alpha,\beta\in\mathbb C。$$**平移**：对 $k\in\mathbb R^d$，有$$\bigl(f(\cdot-k)\bigr)^{\wedge}=e^{-2\pi i\xi\cdot k}\widehat f(\xi)。$$

**证明**：记左端为 $\widehat g(\xi)$。则$$
\begin{aligned}
\widehat g(\xi)
&=\int e^{2\pi i\xi\cdot x}f(x-k)\,dx\\
&=\int e^{-2\pi i\xi\cdot(y+k)}f(y)\,dy\\
&=e^{-2\pi i\xi\cdot k}\int e^{-2\pi i\xi\cdot y}f(y)\,dy
=e^{-2\pi i\xi\cdot k}\widehat f(\xi)。
\end{aligned}
$$

证毕。 （原文此处第一行指数为正号，下一行改为负号，照录。）$\square$

**伸缩**：对 $k\in\mathbb R^d\setminus\{0\}$，有$$\bigl(f(k\cdot)\bigr)^{\wedge}=\frac1{|k|^d}\widehat f\left(\frac{\xi}{|k|}\right)。$$

**证明**：记左端为 $\widehat g(\xi)$。则$$
\begin{aligned}
\widehat g(\xi)
&=\int_{\mathbb R^d}e^{-2\pi i\frac{\xi}{|k|}\cdot |k|x}f(|k|x)\,dx\\
&=\frac1{|k|^d}\int_{\mathbb R^d}e^{-2\pi i\frac{\xi}{|k|}\cdot y}f(y)\,dy\\
&=\frac1{|k|^d}\widehat f(\xi/|k|)。
\end{aligned}
$$

$\square$

**对称性**：$(f(x))^{\vee}=\widehat f(-\xi)$。

**导数**：当 $d=1$ 时，若 $f',f\in L^1(\mathbb R)$ 且 $f'\in C(\mathbb R)$，则$$(f')^{\wedge}=(2\pi i\xi)\widehat f(\xi)。$$

**证明**：对 $N>0$，分部积分得到$$\int_{-N}^{N}e^{-2\pi i\xi x}f'(x)\,dx =2\pi i\xi\int_{-N}^{N}e^{-2\pi i\xi x}f(x)\,dx +\left.e^{-2\pi i\xi x}f(x)\right|_{-N}^{N}。$$由于 $f'\in C(\mathbb R)\cap L^1(\mathbb R)$，极限 $\lim_{x\to\pm\infty}f(x)$ 存在。又因为 $f\in L^1(\mathbb R)\cap C(\mathbb R)$，可知 $\lim_{|x|\to\infty}f(x)=0$。因此，上式最后一项在 $N\to\infty$ 时趋于零，所需结论随即得到。 $\square$

当 $d>1$ 时，类似论证表明$$(\partial_{x_j}f)^{\wedge}=(2\pi i\xi_j)\widehat f(\xi)。$$我们可以把这些结果推广到高阶导数。为此引入多重指标记号。令 $\alpha=(\alpha_1,\ldots,\alpha_d)\in\mathbb N^d$，定义$$|\alpha|:=\alpha_1+\cdots+\alpha_d，\qquad x^\alpha:=x_1^{\alpha_1}\cdots x_d^{\alpha_d}，\qquad D^\alpha f:=\partial_{x_1}^{\alpha_1}\cdots\partial_{x_d}^{\alpha_d}f。$$则对所有 $f\in C_c^\infty(\mathbb R^d)$（具有紧支集的光滑函数），有$$(D^\alpha f)^{\wedge}=(2\pi i)^{|\alpha|}\xi^\alpha\widehat f(\xi)。$$**卷积**：对所有 $f,g\in L^1(\mathbb R^d)$，有$$(f*g)^{\wedge}=\widehat f(\xi)\widehat g(\xi)，\tag{3.4}$$其中卷积 $f*g$ 定义为$$(f*g)(x):=\int_{\mathbb R^d}f(x-y)g(y)\,dy =\int_{\mathbb R^d}f(y)g(x-y)\,dy。$$首先，如果 $f,g\in L^1(\mathbb R^d)$，那么 $f*g\in L^1(\mathbb R^d)$，如下述引理所示。

**引理 3.3（Young 不等式的特殊情形）**：设 $f,g\in L^1(\mathbb R^d)$，则$$\|f*g\|_{L^1}\leq\|f\|_{L^1}\|g\|_{L^1}。$$

**证明**：由富比尼定理，有$$
\begin{aligned}
\int_{\mathbb R^d}|f*g(x)|\,dx
&\leq\int_{\mathbb R^d}dx\int_{\mathbb R^d}|f(x-y)||g(y)|\,dy\\
&\leq\int_{\mathbb R^d}|g(y)|\,dy\cdot\int_{\mathbb R^d}|f(x-y)|\,dx\\
&=\int_{\mathbb R^d}|g(y)|\,dy\cdot\|f\|_{L^1}
=\|g\|_{L^1}\|f\|_{L^1}。
\end{aligned}
$$

$\square$

**式 (3.4) 的证明**：有$$
\begin{aligned}
(f*g)^{\wedge}(\xi)
&=\int_{\mathbb R^d}e^{-2\pi i\xi\cdot x}\,dx\int_{\mathbb R^d}f(x-y)g(y)\,dy\\
&=\int_{\mathbb R^d}e^{-2\pi i\xi\cdot(x-y)}f(x-y)\,dx
\cdot\int_{\mathbb R^d}e^{-2\pi i\xi\cdot y}g(y)\,dy\\
&=\widehat f(\xi)\cdot\widehat g(\xi)。
\end{aligned}
$$

$\square$

## 3.2.2 高斯函数的傅里叶变换

我们可以显式计算一些函数的傅里叶变换。下面是一个重要例子：$$\left(\frac1{\sqrt{4\pi}}e^{-x^2/4}\right)^{\wedge}=e^{-4\pi^2\xi^2}。\tag{3.5}$$更一般地，对 $a>0$，有$$\left(\frac1{\sqrt{4\pi a}}e^{-x^2/(4a)}\right)^{\wedge}=e^{-4\pi^2a^2\xi^2}。$$（原文右端写作 $a^2$，与左端高斯函数的尺度不一致，此处保留原式。）

回忆正态分布 $N(0,\sqrt2)$ 的密度是 $(4\pi)^{-1/2}e^{-x^2/4}$，因此$$\int_{\mathbb R}\frac1{\sqrt{4\pi}}e^{-x^2/4}\,dx=1。\tag{3.6}$$为了证明 (3.5)，有$$\int_{\mathbb R}\frac1{\sqrt{4\pi}}e^{-x^2/4-2\pi ix\xi}\,dx =\int_{\mathbb R}\frac1{\sqrt{4\pi}}e^{-\frac14(x+4\pi i\xi)^2-4\pi^2\xi^2}。$$（原文此式右端积分未写微分 $dx$，此处照录。）

只需证明当 $b=4\pi i\xi$ 时$$\int_{\mathbb R}\frac1{\sqrt{4\pi}}e^{-\frac14(x+b)^2}\,dx=1。\tag{3.7}$$若 $b\in\mathbb R$，则 (3.7) 由变量代换 $y=x+b$ 和 (3.6) 得到。对于复数 $b$，需要使用一些复分析来证明这个恒等式。

令$$g(z)=\frac1{\sqrt{4\pi}}e^{-z^2/4},\qquad z\in\mathbb C。$$则 $g(z)$ 是整个复平面上的解析函数。考虑闭合轮廓$$\gamma_L=\gamma_1\cup\gamma_2\cup\gamma_3\cup\gamma_4，$$其中$$
\begin{aligned}
\gamma_1&=\{x:x\in[-L,L]\},&\gamma_2&=\{L+iy:y\in[0,4\pi\xi]\},\\
\gamma_3&=\{x+4\pi\xi i:x\in[-L,L]\},&\gamma_4&=\{-L+iy:y\in[0,4\pi\xi]\}。
\end{aligned}
$$

由柯西积分定理，对所有 $L$，$\int_{\gamma_L}g(z)\,dz$。（原文此处未写该积分的值，照录。）令 $L\to\infty$，有$$
\begin{aligned}
\int_{\gamma_1}g(z)\,dz&\longrightarrow\int_{-\infty}^{\infty}\frac1{\sqrt{4\pi}}e^{-x^2/4}\,dx=1，\\
\int_{\gamma_3}g(z)\,dz&\longrightarrow-\int_{-\infty}^{\infty}\frac1{\sqrt{4\pi}}e^{-(x+4\pi i\xi)^2/4}\,dx，
\end{aligned}
$$

并且$$\int_{\gamma_2}g(z)\,dz，\qquad\int_{\gamma_4}g(z)\,dz\longrightarrow0。$$这就证明了 (3.7)。

在维数 $d>1$ 时，我们有以下推论。

**引理 3.4**：对 $a>0$，有$$\left(\frac1{(4\pi a)^{d/2}} e^{-|x|^2/4}\right)^\wedge =e^{-4\pi^2|\xi|^2a}。$$（原文左端指数分母为 $4$，未含 $a$，与右端的尺度不一致，此处保留原式。）

**证明**：$$
\begin{aligned}
&\int_{\mathbb{R}^d}\frac1{(4\pi a)^{d/2}}
e^{-|x|^2/(4a)}e^{-2\pi ix\cdot\xi}\,dx\\
&=\prod_{j=1}^d\int_{\mathbb{R}}
\frac1{\sqrt{4\pi a}}e^{-x_j^2/(4a)}
e^{-2\pi ix_j\xi_j}\,dx_j\\
&=\prod_{j=1}^de^{-4\pi^2\xi_j^2a}
=e^{-4\pi^2|\xi|^2a}。
\end{aligned}
$$

$\square$

## 3.2.3 热方程的柯西问题

为求解全空间上的热方程$$\partial_tu=\Delta u，\qquad u(0,x)=\varphi(x)，$$考虑解关于 $x$ 变量的傅里叶变换$$\widehat u(t,\xi)=F[u(t,\cdot)]。$$则 $\widehat u$ 满足$$
\begin{cases}
\partial_t\widehat u(t,\xi)=-4\pi^2|\xi|^2\widehat u(t,\xi),\\
\widehat u(0,\xi)=\widehat\varphi(\xi)。
\end{cases}
$$

固定 $\xi$ 后，$\widehat u(t,\xi)$ 满足一个线性常微分方程，其解为$$\widehat u(t,\xi)=\widehat\varphi(\xi)e^{-4\pi^2|\xi|^2t}。$$于是$$u(t,\cdot)=G_t*\varphi，$$其中$$G_t(x)=\frac1{(4\pi t)^{d/2}}e^{-|x|^2/(4t)}。$$函数 $G_t(x)$ 称为热方程的基本解（fundamental solution）。

考虑全空间上的热方程柯西问题：$$
\begin{cases}
\partial_tu=\Delta u,&t>0,\ x\in\mathbb R^d,\\
u(0,x)=\varphi(x),&x\in\mathbb R^d。
\end{cases}\tag{3.8}
$$

使用傅里叶变换并作一些额外工作，可以证明只要 $\varphi\in L^1(\mathbb R)$，$G_t*\varphi$ 就是 (3.8) 的解。（原文此处写作 $L^1(\mathbb R)$，而本节讨论的是 $\mathbb R^d$ 上的方程，照录。）由于 $G_t(\cdot)$ 在无穷远处衰减得非常快，这一结论对更一般的 $\varphi$ 仍然成立。下面给出一个这样的结果，并对其作直接证明。

**定理 3.5**：假设 $\varphi\in C(\mathbb R^d)\cap L^\infty(\mathbb R^d)$，令 $u(t,x)=(G_t*\varphi)(x)$。则

1. $u\in C^\infty((0,\infty)\times\mathbb R^d)$，并且当 $t>0$、$x\in\mathbb R^d$ 时 $\partial_tu=\Delta u$。
2. 对任意 $x^0\in\mathbb R^d$，有$$
\lim_{\substack{t\downarrow0,\\x\to x^0}}u(t,x)=\varphi(x^0)。\tag{3.9}
$$

我们将引用实分析中的下述结果而不作证明。

**引理 3.6（控制收敛定理）**：设 $f_n\in L^1(\mathbb R^d)$，满足 $|f_n|\leq g$（其中 $g\in L^1(\mathbb R^d)$）。若 $f_n\to f$ 几乎处处成立，则$$\lim_{n\to\infty}\int_{\mathbb R^d}f_n(x)\,dx =\int_{\mathbb R^d}\lim_{n\to\infty}f_n(x)\,dx =\int_{\mathbb R^d}f(x)\,dx。$$

**引理 3.7**：设 $f,g\in L^1(\mathbb R^d)$。若 $\partial_{x_j}f\in C(\mathbb R^d)\cap L^1(\mathbb R^d)\cap L^\infty(\mathbb R^d)$，则 $\partial_{x_j}(g*f)=g*(\partial_{x_j}f)$。

**证明**：令 $e_j$ 为第 $j$ 个坐标方向的单位向量。则$$\frac{(f*g)(x+he_j)-(f*g)(x)}h =\int_{\mathbb R^d}\frac{f(x+he_j-y)-f(x-y)}h g(y)\,dy。$$由中值定理，被积函数可由下式控制：$$\sup|\partial_{x_j}f|\cdot g(y)\in L^1(\mathbb R^d)。$$于是由引理 3.6，$$
\begin{aligned}
\partial_{x_j}(f*g)(x)
&=\lim_{h\to0}\frac{(f*g)(x+he_j)-(f*g)(x)}h\\
&=\int_{\mathbb R^d}\lim_{h\to0}\frac{f(x+he_j-y)-f(x-y)}h g(y)\,dy\\
&=(\partial_{x_j}f)*g(x)，
\end{aligned}
$$

所需结论得证。 $\square$

直接计算可验证 $f=D^\alpha G_t$ 满足引理 3.7 的条件，因此 $D^\alpha u=(D^\alpha G_t)*g$。（原文此处写作 $g$，照录。）这说明 $u\in C^\infty$。

为了证明 $\partial_tu=\Delta u$，由引理 3.7，只需证明 $(\partial_t-\Delta)G=0$。事实上，$$
\begin{aligned}
\partial_tG_t(x)&=\left(-\frac d{2t}+\frac{|x|^2}{4t^2}\right)G_t(x)，\\
\partial_{x_j}G_t(x)&=-\frac{x_j}{2t}G_t(x)，\\
\partial_{x_jx_j}G_t(x)&=\left(-\frac1{2t}+\frac{x_j^2}{4t^2}\right)G_t(x)，
\end{aligned}
$$

所以 $G_t(x)$ 满足热方程。

最后证明 $u=G_t*\varphi$ 以 (3.9) 的意义满足初始条件。注意到 $\int_{\mathbb R^d}G_t(x)\,dx=1$，有$$
\begin{aligned}
\bigl|u(t,x)-\varphi(x^0)\bigr|
&=\left|\int_{\mathbb R^d}G_t(y)\bigl(\varphi(x-y)-\varphi(x^0)\bigr)\,dy\right|\\
&\int_{|y|\geq\varepsilon}G_t(y)\bigl(|\varphi(x-y)|+|\varphi(x^0)|\bigr)\,dy\\
&\quad+\int_{|y|\leq\varepsilon}G_t(y)|\varphi(x-y)-\varphi(x^0)|\,dy\\
&\leq2\sup|\varphi|\int_{|y|\geq\varepsilon}G_t(y)\,dy
 +\sup_{|y|\leq\varepsilon}|\varphi(x-y)-\varphi(x^0)|。
\end{aligned}
$$

（原文这一估计的第二行未写关系符号，此处照录。）

由于 $G_t(y)=t^{-d/2}G_1(y/\sqrt t)$，有$$\int_{|y|\geq\varepsilon}G_t(y)\,dy =\int_{|z|\geq\varepsilon/\sqrt t}G_1(z)\,dz\longrightarrow0，\qquad t\downarrow0。$$因此$$
\limsup_{\substack{t\downarrow0,\\x\to x^0}}|u(t,x)-\varphi(x^0)|
\leq\sup_{|y|\leq\varepsilon}|\varphi(x^0-y)-\varphi(x^0)|。
$$

由于 $\varepsilon$ 任意且 $\varphi$ 连续，左端极限必须为零。证毕。

事实上，上面的证明使用了关于逼近恒等元（approximate identity）的一个一般结果。

**引理 3.8**：设 $\{k_n(x)\}$ 是非负连续函数。假设

1. 对所有 $n$，$\int_{\mathbb R^d}k_n(x)\,dx=1$；
2. 对所有 $\varepsilon>0$，$\lim_{n\to\infty}\int_{|x|\geq\varepsilon}k_n(x)\,dx=0$。

则对所有有界连续函数 $g$，有$$\lim_{n\to\infty}\int_{\mathbb R^d}k_n(x)g(x)\,dx=g(0)。$$这样的 $\{k_n(x)\}$ 称为一个逼近恒等元，它为狄拉克 $\delta$ 函数赋予了数学意义。这两个条件事实上也是必要条件；另见 [5, 第 11.1 章] 及 [1, 附录 C.4]。

**证明**：设 $|g(x)|\leq M$。则$$
\begin{aligned}
\left|\int_{\mathbb R^d}k_n(x)g(x)\,dx-g(0)\right|
&=\left|\int_{\mathbb R^d}k_n(x)\bigl(g(x)-g(0)\bigr)\,dx\right|\\
&\leq\sup_{|x|\leq\varepsilon}|g(x)-g(0)|
+2M\int_{|x|>\varepsilon}k_n(x)\,dx。
\end{aligned}
$$

使用第二个条件并取上极限，得到$$\limsup_{n\to\infty}\left|\int_{\mathbb R^d}k_n(x)g(x)\,dx-g(0)\right| \leq\sup_{|x|\leq\varepsilon}|g(x)-g(0)|。$$由于 $\varepsilon$ 任意且 $g$ 在 $0$ 处连续，左端的极限必须为零。 $\square$

热核 $\{G_t(x)\}_{t>0}$ 在 $t\downarrow0$ 时给出一个逼近恒等元。

## 3.2.4 基本解与由伸缩对称性得到的推导

本部分遵循 [1, 第 2.3.1.a 节] 的叙述。

基本解 $G(t,x)=G_t(x)$ 满足下列柯西问题$$
\begin{cases}
\partial_tG=\Delta G,\\
G(0,x)=\delta(x)，
\end{cases}\tag{3.10}
$$

其中 $\delta$ 是满足$$\delta*\varphi=\varphi，\qquad\forall\varphi\in C(\mathbb R)$$（原文此处写作 $C(\mathbb R)$，而基本解定义在 $\mathbb R^d$ 上，照录。）

的广义函数（generalized function）。

物理学家通常将函数 $\delta(x)$ 想成$$
\delta(x)=
\begin{cases}
\infty,&x=0,\\
0,&x\neq0，
\end{cases}
$$

使得 $\int_{\mathbb R^d}\delta(x)\,dx=1$。对我们而言，可以把 $\delta(x)$ 看作逼近恒等元的极限。事实上，$$
\lim_{t\downarrow0}G_t(x)=
\begin{cases}
\infty,&x=0,\\
0,&x\neq0。
\end{cases}
$$

下面利用热方程的伸缩对称性，给出 (3.10) 解的第二种推导。为简单起见，假设 $d=1$。

我们寻找在变换$$u(t,x)\longmapsto u_\lambda:=\lambda^\alpha u(\lambda t,\lambda^\beta x)$$下不变的解。令 $u=u_\lambda$，得到$$u(t,x)=\frac1{t^\alpha}v\left(\frac{x}{t^\beta}\right)，\qquad v(y)=u(1,y)。$$由此$$\partial_tu=-\alpha t^{-\alpha-1}v(xt^{-\beta}) -\beta t^{-\alpha}xt^{-\beta}v'(xt^{-\beta})，\qquad \partial_{xx}u=t^{-\alpha}t^{-2\beta}v''(xt^{-\beta})。$$（原文此项写作 $-\beta t^{-\alpha}xt^{-\beta}v'(xt^{-\beta})$，按求导应多一个因子 $t^{-1}$；照录原式。）

由热方程 $\partial_tu=\partial_{xx}u$，$t$ 的幂次必须相同，因此$$\alpha+1=\alpha+2\beta\quad\Longrightarrow\quad\beta=\frac12。$$而函数 $v$ 必须满足$$-\alpha v(r)-\beta rv'(r)=v''(r)。$$为了确定 $\alpha$，假设初始条件也在变换下不变，即$$u_\lambda(0,x)=\lambda^\alpha u(0,x) =\lambda^\alpha\delta(\lambda^{1/2}x)=\delta(x)。$$利用 $\int\delta(x)\,dx=1$，得到 $\alpha=1/2$。

因此 $v$ 满足$$\frac12v+\frac12rv'+v''=0。$$积分一次，得到$$\frac12rv+v'=\operatorname{const}=0，$$其中在这里取定常数所依据的是$$\lim_{r\to\infty}v(r)=\lim_{r\to\infty}v'(r)=0。$$最后，由 $v'=-\frac12rv$ 得到$$v=Ce^{-r^2/4}。$$

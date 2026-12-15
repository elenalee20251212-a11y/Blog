---
title: Honor PDE 课程讲义 - 5.1-5.3 达朗贝尔公式与非齐次问题
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 14
---

# 5 波动方程

本章研究波动方程$$
\begin{cases}
u_{tt}-\Delta u=f(t,x)，&t>0,\ x\in\Omega，\\
u(0,x)=g(x)，&x\in\Omega，\\
u_t(0,x)=h(x)，&x\in\Omega，
\end{cases}
\tag{5.1}
$$

以及某些边界条件。注意，方程中出现了关于 $t$ 的二阶导数，因此还需要对 $u_t(0,\cdot)$ 施加另一个初始条件。

引入达朗贝尔算子记号$$\Box:=\partial_{tt}-\Delta。$$

## 5.1 一维情形与达朗贝尔公式

### 5.1.1 傅里叶变换

考虑全空间上的波动方程$$\partial_{tt}u(t,x)=\Delta u(t,x)，\qquad x\in\mathbb{R}^d。$$令 $\widehat u(t,\xi)=\widehat{[u(t,\cdot)]}(\xi)$。则 $\widehat u$ 满足$$\widehat u_{tt}(t,\xi) =-4\pi^2|\xi|^2\widehat u(t,\xi)，$$初始条件为$$\widehat u(0,\xi)=\widehat g(\xi)，\qquad \widehat u_t(0,\xi)=\widehat h(\xi)。$$这个线性常微分方程的解为$$\widehat u(t,\xi) =\widehat g(\xi)\cos(2\pi|\xi|t) +\frac{\widehat h(\xi)}{2\pi|\xi|} \sin(2\pi|\xi|t)。$$因此$$u(t,\cdot) =\bigl[\cos(2\pi|\xi|t)\bigr]^\vee*g +\left[\frac{\sin(2\pi|\xi|t)}{2\pi|\xi|}\right]^\vee*h。 \tag{5.2}$$然而，除了 $d=1$ 外，计算逆傅里叶变换并不是一件平凡的工作。

由于 $\cos\theta=\frac12(e^{i\theta}+e^{-i\theta})$，有$$
\begin{aligned}
\bigl[\cos(2\pi|\xi|t)\bigr]^\vee
&=\frac12\int_{\mathbb{R}}
\left(e^{2\pi i\xi(x+t)}+e^{2\pi i\xi(x-t)}\right)\,d\xi\\
&=\frac12\left[\delta(x+t)+\delta(x-t)\right]。
\end{aligned}
$$

注意到$$\frac{\sin(2\pi|\xi|t)}{2\pi|\xi|} =\frac{\sin(2\pi\xi t)}{2\pi\xi} =\int_0^t\cos(2\pi\xi s)\,ds。$$所以$$
\begin{aligned}
\left[\frac{\sin(2\pi|\xi|t)}{2\pi|\xi|}\right]^\vee
&=\int_0^t[\cos(2\pi\xi s)]^\vee\,ds\\
&=\int_0^t\frac12\left[\delta(x+s)+\delta(x-s)\right]\,ds\\
&=\frac12 1_{\{0\leq-x\leq t\}}
+\frac12 1_{\{0\leq x\leq t\}}\\
&=\frac12 1_{[-t,t]}(x)。
\end{aligned}
$$

由此得到在 $\mathbb{R}^1$ 上求解波动方程的达朗贝尔公式。

**定理 5.1（达朗贝尔公式）**：设 $g\in C^2(\mathbb{R})$，$h\in C^1(\mathbb{R})$。则$$u(t,x)=\frac12\left[g(x-t)+g(x+t)\right] +\frac12\int_{x-t}^{x+t}h(y)\,dy \tag{5.3}$$是（5.1）的经典解。

特别地，对任意 $x_0\in\mathbb{R}$，$$\lim_{(t,x)\to(0,x_0)}u(t,x)=g(x_0)，\qquad \lim_{(t,x)\to(0,x_0)}u_t(t,x)=h(x_0)。$$

### 5.1.2 特征线法

我们将使用特征线法给出（5.3）的另一种推导。

由于$$\Box=(\partial_t-\partial_x)(\partial_t+\partial_x) =(\partial_t+\partial_x)(\partial_t-\partial_x)，$$对任意 $F\in C^1$，有$$0=\Box F(x-t)=\Box F(x+t)。$$（原文此处只假设 $F\in C^1$，但经典意义下的 $\Box F$ 需要二阶导数。）

因此设$$u(t,x)=F(x+t)+G(x-t)， \tag{5.4}$$即把解写成两个行波解（travelling wave solutions）之和。由初始条件得到$$
\begin{cases}
F(x)+G(x)=g(x)，\\
F'(x)-G'(x)=h(x)，
\end{cases}
\Longrightarrow
\begin{cases}
\displaystyle F(x)=\frac12g(x)+\frac12\int_0^xh(y)\,dy，\\[8pt]
\displaystyle G(x)=\frac12g(x)-\frac12\int_0^xh(y)\,dy。
\end{cases}
$$

这就给出了（5.3）。事实上，这是唯一的经典解。

**唯一性**：设 $u(t,x)$ 是 $\mathbb{R}^1$ 上（5.1）的经典解。由于$$(\partial_t-\partial_x)[(\partial_t+\partial_x)u]=0，$$由特征线法可知$$(\partial_t+\partial_x)u=F(x+t)。 \tag{5.5}$$为了解（5.5），令$$\eta(t)=u(t,x_0+t)。$$则$$
\begin{aligned}
\eta(t)
&=\eta(0)+\int_0^tf(x_0+2s)\,ds\\
&=u(0,x_0)+F(2t+x_0)-F(x_0)\\
&=g(x-t)+F(x+t)-F(x-t)。
\end{aligned}
$$

因此任意经典解都必须具有（5.4）的形式。$\square$

（原文该积分中写作 $f$，而非前文的 $F$，照录。）

### 5.1.3 达朗贝尔公式的应用

由（5.3）可知，如果$$g(x)=f(x)=0，\qquad\forall|x-x_0|\leq t，$$则 $u(t,x_0)=0$。（原文此处写作 $f$，照录；结合初值记号，疑为 $h$。）这可以解释为：初始数据在时刻 $t$ 对距离小于 $t$ 的位置产生影响，即波速为 $1$。

一般地，对波动方程$$\partial_{tt}u=a^2\Delta u，\qquad a>0，$$波速为 $a$。

例如，回忆真空中的麦克斯韦方程$$\nabla\cdot E=0，\qquad \nabla\times E=-\frac{\partial B}{\partial t}，\qquad \nabla\cdot B=0，\qquad \nabla\times B=\mu_0\varepsilon_0\frac{\partial E}{\partial t}，$$可以推出$$\partial_{tt}E=\mu_0\varepsilon_0\Delta E，\qquad \partial_{tt}B=\mu_0\varepsilon_0\Delta B。$$因此电磁波的速度，即光速为 $c=\sqrt{\mu_0\varepsilon_0}$，其中 $\mu_0,\varepsilon_0$ 是可以通过实验测量的物理常数。

（原文由所列麦克斯韦方程推出 $\partial_{tt}E=\mu_0\varepsilon_0\Delta E$、$\partial_{tt}B=\mu_0\varepsilon_0\Delta B$，并给出 $c=\sqrt{\mu_0\varepsilon_0}$；这些式子彼此一致，但与前列麦克斯韦方程不符。按该方程组应有 $\partial_{tt}E=(\mu_0\varepsilon_0)^{-1}\Delta E$、$\partial_{tt}B=(\mu_0\varepsilon_0)^{-1}\Delta B$，相应波速为 $(\mu_0\varepsilon_0)^{-1/2}$。此处照录原文并标明。）

还可以利用定理 5.1 和反射原理（reflection principle），在半直线上求解波动方程。考虑带有狄利克雷边界条件的 $\mathbb{R}_+$ 上的波动方程$$
\begin{cases}
u_{tt}=u_{xx}，&t>0,\ x>0，\\
u(0,x)=g(x)，&x>0，\\
u_t(0,x)=h(x)，&x>0，\\
u(t,0)=0，&t>0。
\end{cases}
\tag{5.6}
$$

令$$
\widetilde u(t,x)=
\begin{cases}
u(t,x)，&x>0，\\
-u(t,-x)，&x<0。
\end{cases}
$$

这是 $u(t,x)$ 的奇延拓。则 $\widetilde u(t,x)$ 在 $\mathbb{R}^1$ 上满足波动方程，初始条件为$$\widetilde u(0,x)=\widetilde g(x)，\qquad \widetilde u_t(0,x)=\widetilde h(x)，$$其中 $\widetilde g,\widetilde h$ 分别是 $g,h$ 的奇延拓。由定理 5.1，$$
u(t,x)=
\begin{cases}
\displaystyle\frac12\left[g(x-t)+g(x+t)\right]
+\displaystyle\frac12\int_{x-t}^{x+t}h(y)\,dy，&x\geq t>0，\\[10pt]
\displaystyle\frac12\left[g(x+t)-g(t-x)\right]
+\displaystyle\frac12\int_{t-x}^{x+t}h(y)\,dy，&0<x<t。
\end{cases}
$$

类似地，可以使用偶延拓处理诺伊曼边界条件 $u_x(t,0)=0$。

## 5.2 球面平均法

当 $d\geq2$ 时，引入球面平均法（method of spherical mean）求解波动方程。正如（5.2）所显示的，球面对称性在傅里叶表示中发挥着作用。

对 $x\in\mathbb{R}^d$ 以及 $t,r>0$，定义$$
\begin{aligned}
U(x;t,r)&=\dashint_{\partial B_r(x)}u(t,y)\,dS(y)，\\
G(x;r)&\dashint_{\partial B_r(x)}g(y)\,dS(y)，\\
H(x;r)&\dashint_{\partial B_r(x)}h(y)\,dS(y)。
\end{aligned}
$$

（原文定义 $G,H$ 的两行均未写等号，此处照录。）

**引理 5.2（欧拉–泊松–达布方程）**：固定 $x\in\mathbb{R}^d$。函数 $U,G,H$ 满足欧拉–泊松–达布方程$$
\begin{cases}
U_{tt}-U_{rr}-\dfrac{d-1}{r}U_r=0，\\
U(0,\cdot)=G，\qquad U_t(0,\cdot)=H。
\end{cases}
\tag{5.7}
$$

补充说明，如果 $\varphi$ 是球面对称的，即 $\varphi(x)=\varphi(|x|)$，则$$\Delta\varphi(x) =\left(\partial_{rr}+\frac{d-1}{r}\partial_r\right)\varphi(r)， \qquad |x|=r。$$

**证明**：略去 $U$ 对 $x$ 的依赖。可以写成$$U(t,r)=\frac1{|\partial B_1|} \int_{\partial B_1}u(t,x+ry)\,dS(y)。$$因此$$
\begin{aligned}
\partial_rU(t,r)
&=\frac1{|\partial B_1|}
\int_{\partial B_1}\nabla(t,x+ry)\cdot y\,dS(y)\\
&=\frac1{|\partial B_1|}
\int_{B_1}\Delta u(t,x+ry)\,dy\\
&=\frac rd\left(\dashint_{B_r(x)}\Delta u(t,y)\,dy\right)，
\end{aligned}
$$

（原文此处写作 $\nabla(t,x+ry)$，未写出函数 $u$，照录。）

其中第二行使用了散度定理，以及 $y$ 是 $\partial B_1$ 上的法向量这一事实。特别地，由 $u\in C^2$，$$\lim_{r\to0^+}\partial_rU(t,r)=0。 \tag{5.8}$$由余面积公式，$$\partial_r\int_{B_r}f(x)\,dx =\int_{\partial B_r}f(x)\,dS(x)。$$于是$$
\begin{aligned}
\partial_{rr}U(t,r)
&=\partial_r\left[\frac rd
\left(\dashint_{B_r(x)}\Delta u(y)\,dy\right)\right]\\
&=\left(\frac1d-1\right)
\left(\dashint_{B_r(x)}\Delta u(y)\,dy\right)
+\left(\dashint_{\partial B_r(x)}\Delta u(y)\,dS(y)\right)，
\end{aligned}
$$

其中使用了 $|B_r|=\alpha_dr^d$。因此$$
\begin{aligned}
U_{rr}+\frac{d-1}{r}U_r
&=\dashint_{\partial B_r(x)}\Delta u(y)\,dS(y)\\
&=\dashint_{\partial B_r(x)}\partial_{tt}u(y)\,dS(y)
=U_{tt}。
\end{aligned}
$$

初始条件是直接的。$\square$

当 $d=3$ 时，欧拉–泊松–达布方程变为$$U_{tt}-\left(U_{rr}+\frac2rU_r\right)=0。$$令 $\widetilde U=rU$。则$$\partial_r\widetilde U=U+r\partial_rU，\qquad \partial_{rr}\widetilde U=2\partial_rU+r\partial_{rr}U，\qquad \partial_{tt}\widetilde U=r\partial_{tt}U。$$因此 $\widetilde U_{tt}=\widetilde U_{rr}$。结合（5.8），$\widetilde U$ 在 $\mathbb{R}_+$ 上满足带有狄利克雷边界条件的波动方程。当 $r<t$ 时，$$\widetilde U(x;r,t) =\frac12\left[\widetilde G(r+t)-\widetilde G(t-r)\right] +\frac12\int_{t-r}^{t+r}\widetilde H(y)\,dy。$$为了恢复 $u$，有$$u(t,x)=\lim_{r\to0^+}\frac{\widetilde U(x;r,t)}r =\widetilde G'(t)+\widetilde H(t)。$$下面计算 $\widetilde G$：$$
\begin{aligned}
\widetilde G(t)
&=\frac{\partial}{\partial t}\left(
t\dashint_{\partial B_t(x)}g(y)\,dS(y)\right)\\
&=\dashint_{\partial B_t(x)}g(y)\,dS(y)
+t\frac{\partial}{\partial t}
\left(\dashint_{\partial B_t(x)}g(y)\,dS(y)\right)\\
&=\dashint_{\partial B_t(x)}g(y)\,dS(y)
+t\left(\dashint_{\partial B_1}
\nabla g(x+ty)\cdot y\,dS(y)\right)\\
&=\dashint_{\partial B_t(x)}g(y)\,dS(y)
+t\left(\dashint_{\partial B_t(x)}
\nabla g(y)\cdot\frac{y-x}{t}\,dS(y)\right)。
\end{aligned}
$$

代入上式，得到 $\mathbb{R}^3$ 中波动方程解的基尔霍夫公式（Kirchhoff’s formula）：$$u(t,x) =\dashint_{\partial B_t(x)} \left[th(y)+g(y)+\nabla g(y)\cdot(y-x)\right]\,dS(y)。 \tag{5.9}$$当 $d=2$ 时，不能通过变量代换将（5.7）化为波动方程。不过，可以把 $\mathbb{R}^2$ 中的函数看成 $\mathbb{R}^3$ 中函数的投影。具体地，令$$
\begin{gathered}
\overline u(t,x_1,x_3,x_3)=u(t,x_1,x_2)，
\\
\overline g(x_1,x_2,x_3)=g(x_1,x_2)，\qquad
\overline h(x_1,x_2,x_3)=h(x_1,x_2)。
\end{gathered}
$$

（原文在 $\overline u$ 的自变量中将 $x_3$ 重复两次，照录。）

则 $\overline u$ 在 $\mathbb{R}^3$ 中满足波动方程，因此由（5.9），令 $\overline x=(x,0)$，有$$u(t,x)=\overline u(t,\overline x) =\frac{\partial}{\partial t} \left(t\dashint_{\partial\overline B_t(\overline x)} \overline g\,d\overline S\right) +t\left(\dashint_{\partial\overline B_t(\overline x)} \overline h\,d\overline S\right)。$$其中 $\gamma(y)=\sqrt{t^2-|y-x|^2}$ 为以 $(x,0)$ 为球心的上半球。直接计算得到$$\nabla\gamma =\frac{y-x}{\sqrt{t^2-|y-x|^2}}，\qquad 1+|\nabla\gamma|^2 =\frac{t^2}{t^2-|x-y|^2}。$$于是$$
\begin{aligned}
\dashint_{\partial\overline B_t(\overline x)}
\overline g\,d\overline S
&=\frac1{4\pi t^2}\int_{B_t(x)}
2g(y)\sqrt{1+|\nabla\gamma|^2}\,dy\\
&=\frac1{2\pi}\int_{B_t(x)}
\frac{g(y)}{\sqrt{t^2-|x-y|^2}}\,dy\\
&=\frac{t^2}{2}
\left(\dashint_{B_t(x)}
\frac{g(y)}{\sqrt{t^2-|x-y|^2}}\,dy\right)\\
&=\frac t2\dashint_{B_1}
\frac{g(x+ty)}{\sqrt{1-|y|^2}}\,dy。
\end{aligned}
$$

对 $t$ 求导，得到$$
\begin{aligned}
&\frac12\dashint_{B_1}
\frac{g(x+ty)}{\sqrt{1-|y|^2}}\,dy\\
&\quad+\frac t2\dashint_{B_1}
\frac{\nabla g(x+ty)\cdot y}{\sqrt{1-|y|^2}}\,dy\\
&=\frac t2\left(\dashint_{B_t(x)}
\frac{g(y)+\nabla g(y)\cdot(y-x)}
{\sqrt{t^2-|x-y|^2}}\,dy\right)。
\end{aligned}
$$

对于含 $\overline h$ 的项，有$$t\left(\dashint_{\partial\overline B_t(\overline x)} \overline h\,d\overline S\right) =\frac{t^2}{2}\left(\dashint_{B_t(x)} \frac{h(y)}{\sqrt{t^2-|x-y|^2}}\,dy\right)。$$合并上述各式，得到 $\mathbb{R}^2$ 中求解波动方程的泊松公式（Poisson’s formula）：$$u(t,x)=\frac12\left(\dashint_{B_t(x)} \frac{tg(y)+t\nabla g(y)\cdot(y-x)+t^2h(y)} {\sqrt{t^2-|x-y|^2}}\right)。 \tag{5.10}$$在（5.9）和（5.10）中，都需要 $g\in C^3$、$h\in C^2$，以保证 $u\in C^{2,2}$。

（5.9）与（5.10）之间有一个关键区别。在（5.9）中，解 $u(t,x)$ 依赖于球面 $\partial B_t(x)$ 上的初始数据；而在（5.10）中，它依赖于整个球 $B_t(x)$。从物理上看，这反映了三维波既有波前又有波后，而二维波没有波后的现象。

## 5.3 非齐次问题

使用 Duhamel 原理求解非齐次问题$$
\begin{cases}
u_{tt}u=\Delta u+f，\\
u(0,\cdot)=0，\qquad u_t(0,\cdot)=0。
\end{cases}
\tag{5.11}
$$

（原文式（5.11）左端写作 $u_{tt}u$，比通常的波动方程多一个 $u$，此处保留原式。）

**定理 5.3**：设 $v(t,x;s)$ 满足$$
\begin{cases}
v_{tt}(t,x;s)=\Delta v(t,x;s)，&t>s,\ x\in\mathbb{R}^d，\\
v(s,x;s)=0，\\
v_t(s,x;s)=f(s,x)。
\end{cases}
$$

则$$u(t,x)=\int_0^tv(t,x;s)\,ds$$满足（5.11）。

注意，非齐次项 $f$ 出现在 $v_t$ 而不是 $v$ 的初始条件中。这是因为形式上可以将（5.11）写为$$
\partial_t
\begin{bmatrix}
u\\u_t
\end{bmatrix}
=
\begin{bmatrix}
0&1\\
\Delta&0
\end{bmatrix}
\begin{bmatrix}
u\\u_t
\end{bmatrix}
+
\begin{bmatrix}
0\\f
\end{bmatrix}，
\qquad
\left.
\begin{bmatrix}
u\\u_t
\end{bmatrix}\right|_{t=0}
=
\begin{bmatrix}
g\\h
\end{bmatrix}。
$$

（原文此处给出初值 $g,h$，与（5.11）中的零初值不一致，照录。）

所以 $f$ 与 $h$ 相联系。

**证明**：有$$
\begin{aligned}
\partial_tu
&=v(t,x;t)+\int_0^t\partial_tv(t,x;s)\,ds\\
&=\int_0^t\partial_tv(t,x;s)\,ds，
\end{aligned}
$$

以及$$
\begin{aligned}
\partial_{tt}u
&=\partial_tv(t,x;t)+\int_0^t\partial_{tt}v(t,x;s)\,ds\\
&=f(t,x)+\int_0^t\Delta v(t,x;s)\,ds\\
&=f(t,x)+\Delta u。
\end{aligned}
$$

$\square$

下面看几个例子。在一维情形，$$v(t,x;s)=\frac12\int_{x-t+s}^{x+t-s}f(s,y)\,dy，$$所以$$
\begin{aligned}
u(t,x)
&=\frac12\int_0^t\int_{x-t+s}^{x+t-s}
f(s,y)\,dy\,ds\\
&=\frac12\int_0^t\int_{x-s}^{x+s}
f(t-s,y)\,dy\,ds。
\end{aligned}
$$

依赖域是锥$$D=\{(s,y)\in\mathbb{R}_+\times\mathbb{R}: 0\leq s\leq t,\ |x-y|\leq t-s\}。$$在三维情形，$$v(t,x;s) =(t-s)\left(\dashint_{\partial B_{t-s}(x)} f(s,y)\,dS(y)\right)，$$从而$$
\begin{aligned}
u(t,x)
&=\int_0^t(t-s)\left(\dashint_{\partial B_{t-s}(x)}
f(s,y)\,dS(y)\right)\,ds\\
&=\int_0^t\frac1{4\pi}
\int_{\partial B_{t-s}(x)}
\frac{f(s,y)}{t-s}\,dS(y)\,ds\\
&=\frac1{4\pi}\int_{B_t(x)}
\frac{f(t-|y-x|,y)}{|y-x|}\,dy。
\end{aligned}
$$

同样，影响域是锥$$D=\{(s,y)\in\mathbb{R}_+\times\mathbb{R}^3: 0\leq s\leq t,\ |x-y|\leq t-s\}。$$

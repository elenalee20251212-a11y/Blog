---
title: Honor PDE 课程讲义 - 4.1-4.2 基本解与泊松核
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 9
---

# 4.1 基本解

本节将研究拉普拉斯方程 $\Delta u=0$ 和泊松方程 $-\Delta u=f$。与热方程类似，基本解和格林函数在解理论中起着重要作用。

若函数 $\Phi$ 满足$$-\Delta u(x)=\delta(x)，\qquad x\in\mathbb{R}^d$$则称 $\Phi$ 为基本解。给定区域 $\Omega$，若 $y\in\Omega$，称 $G(x;y)$ 为该区域的格林函数，如果$$-\Delta G(x;y)=\delta(x-y)\quad\text{于 }\Omega，\qquad G(x;y)=0\quad\text{于 }\partial\Omega。$$（原文定义基本解时，方程写作 $-\Delta u(x)=\delta(x)$，而非 $-\Delta\Phi(x)=\delta(x)$；此处照录。）

我们可以利用格林函数求解区域上的拉普拉斯方程。事实上，若 $u\in C^2(\Omega)\cap C(\overline{\Omega})$ 满足$$-\Delta u=0\quad\text{于 }\Omega，\qquad u=g\quad\text{于 }\partial\Omega。\tag{4.1}$$则形式上有$$
\begin{aligned}
u(y)
&=\int_\Omega\delta(x-y)u(x)\,dx\\
&=\int_\Omega(-\Delta G(x;y))u(x)\,dx\\
&=\int_\Omega(-\Delta u)G(x;y)\,dx-\int_{\partial\Omega}\frac{\partial G(x;y)}{\partial n}u\,dS
+\int_{\partial\Omega}G(x;y)\frac{\partial u}{\partial n}\,dS\\
&=\int_{\partial\Omega}\left(-\frac{\partial G(x;y)}{\partial n}\right)g(x)\,dS(x)。\tag{4.2}
\end{aligned}
$$

## 4.1.1 傅里叶变换法

设 $\Phi(x)$ 是基本解。则其傅里叶变换满足$$4\pi^2|\xi|^2\widehat{\Phi}(\xi)=1，$$因而$$G(x)=\left(\frac{1}{4\pi^2|\xi|^2}\right)^\vee =\int_{\mathbb{R}^d}\frac{e^{2\pi ix\cdot\xi}}{4\pi^2|\xi|^2}\,d\xi。 \tag{4.3}$$（原文在式 (4.3) 中将逆傅里叶变换记为 $G$，而前文将基本解记为 $\Phi$；后文亦交替使用，照录。）

除非 $d\geq3$，否则这个积分在经典意义下不存在。

我们有两个观察。首先，函数 $G$ 是径向对称的，即 $G(x)=G(|x|)$。事实上，对任意正交变换 $O:\mathbb{R}^d\to\mathbb{R}^d$，$$G(Ox)=\int\frac{1}{4\pi^2|\xi|^2}e^{2\pi i(Ox\cdot\xi)}\,d\xi =\int\frac{1}{4\pi^2|\xi|^2}e^{2\pi ix\cdot O^T\xi}\,d\xi =G(x)，$$因为 $|O\xi|=|\xi|$。其次，对 $\lambda>0$ 有缩放关系：$$G(\lambda x)=\int\frac{1}{4\pi^2|\xi|^2}e^{2\pi ix\cdot(\lambda\xi)}\,d\xi =\frac1{\lambda^{d-2}}\int\frac{1}{4\pi^2|\lambda\xi|^2}e^{2\pi ix\cdot(\lambda\xi)}\,d(\lambda\xi) =\frac1{\lambda^{d-2}}G(x)。$$所以当 $d\geq3$ 时，$G(x)=c_d|x|^{d-2}$。

（原文此处指数写作 $d-2$，与后文所得基本解公式中的 $2-d$ 不一致；这里照录原文。）

为了确定常数 $c_d$，使用如下论证。对任意包含原点的区域 $\Omega$，有$$1=\int_\Omega\delta(x)\,dx =\int_\Omega(-\Delta\Phi)\cdot1 =-\int_{\partial\Omega}\frac{\partial\Phi}{\partial n}\cdot1。$$取 $\Omega=B_r(0)$，得到$$1=\int_{\partial B_r(0)}(d-2)\frac{c_d}{r^{d-1}}\,dS =(d-2)\frac{|\partial B_r|}{r^{d-1}}。$$（原文第二个等号处未保留系数 $c_d$，照录。）

令 $|B_r|=\alpha_dr^d$，则 $|\partial B_r|=d\alpha_dr^{d-1}$，从而$$c=\frac{1}{(d-2)d\alpha_d}。$$已知$$\alpha_d=|B_1|=\frac{\pi^{d/2}}{\Gamma(d/2+1)}。$$为说明 $\delta$ 函数出现的原因，我们陈述如下结果。

**定理 4.1**：设 $f\in C_c^2(\mathbb{R}^d)$，且 $d\geq3$。则$$u(x)=(\Phi*f)(x) =\frac{1}{d(d-2)\alpha_d}\int_{\mathbb{R}^d}\frac{f(y)}{|x-y|^{d-2}}\,dy$$属于 $C^2(\mathbb{R}^d)$，并满足 $-\Delta u=f$。

**证明**：直接计算可得 $\Delta\Phi(x)=0$（$x\neq0$），并且 $\partial_{ij}(\Phi*f)=\Phi*(\partial_{ij}f)$ 存在，故 $u\in C^2$。

固定 $x$，取足够大的 $R$，使得 $f$ 的支集包含在 $B_R(x)$ 内。将积分分成$$\Delta u(x)=\int_{|y|\leq R}\Phi(y)\Delta_xf(x-y)\,dy =\int_{\varepsilon\leq|y|\leq R}\Phi(y)\Delta_xf(x-y)\,dy +\int_{|y|<\varepsilon}\Phi(y)\Delta_xf(x-y)\,dy=:I_1+I_2，$$其中 $I_1$ 在 $\varepsilon\leq|y|\leq R$ 上积分，$I_2$ 在 $|y|<\varepsilon$ 上积分。由于 $f$ 在 $\partial B_R$ 上为零，对 $I_1$ 分部积分，得到$$
\begin{aligned}
I_1
&=-\int_{\varepsilon\leq|y|\leq R}\Delta_y\Phi(y)f(x-y)\,dy\\
&\quad-\int_{\partial B_\varepsilon}\frac{\partial f}{\partial n}(x-y)\Phi(y)\,dS
+\int_{\partial B_\varepsilon}f(x-y)\frac{\partial\Phi}{\partial n}\,dS\\
&=0+I_{11}+I_{12}。
\end{aligned}
$$

由于 $\Phi(y)=c_d|y|^{2-d}$，有$$|I_{11}| \leq\|Df\|_{L^\infty}\int_{\partial B_\varepsilon}\Phi \leq\|Df\|_{L^\infty}c_d\frac{\varepsilon^{d-1}}{\varepsilon^{d-2}} \longrightarrow0。$$然后，$$
\begin{aligned}
|I_{12}-f(x)|
&\leq\sup_{|y|\leq\varepsilon}|f(x-y)-f(x)|
\int_{\partial B_\varepsilon}-\frac{\partial\Phi}{\partial n}\,dS\\
&=\sup_{|y|\leq\varepsilon}|f(x-y)-f(x)|
\longrightarrow0。
\end{aligned}
$$

其中用到 $-\partial\Phi/\partial n\geq0$，且 $\int_{\partial B_\varepsilon}-\frac{\partial\Phi}{\partial n}\,dS=1$。对于 $I_2$，$$|I_2| \leq\|D^2f\|_{L^\infty}\int_{|y|\leq\varepsilon}G(\varepsilon) \leq\|D^2f\|_{L^\infty}c_d\frac{\varepsilon^d}{\varepsilon^{d-2}} \longrightarrow0。$$（原文此处写作 $G(\varepsilon)$，与前文使用的基本解记号 $\Phi$ 不一致，照录。）

于是 $\Delta u(x)=-f(x)$，即 $-\Delta u=f$。$\square$

**注 4.1**：上述证明除了使用 $\Delta\Phi=0$（$x\neq0$）外，还使用了$$\int_{\partial B_r}\frac{\partial\Phi}{\partial n}\,dS=-1，$$以及$$\int_{B_r}G(y)\,dy\longrightarrow0，\qquad \int_{\partial B_r}G(y)\,dS\longrightarrow0 \quad(r\to0)。$$这些性质在 $d=1,2$ 时仍然成立，正如后文将看到的。

在 $d=3$ 时，基本解为 $\Phi(x)=c|x|^{-1}$。这一形式在物理学中有重要意义。在静电场中，麦克斯韦方程表明电场向量 $\vec E$ 满足$$\nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}，\qquad \nabla\times\vec E=0，$$其中 $\rho$ 是电荷密度，$\varepsilon_0$ 是一个物理常数。第二个方程意味着 $\vec E$ 是无旋场，因此可写成 $\vec E=\nabla\Phi$，其中 $\Phi$ 是标量势。将其代入第一个方程，得到$$\Delta\Phi=\frac{\rho}{\varepsilon_0}。$$考虑位于原点、强度为 $q$ 的点电荷，其电荷密度为 $\rho(x)=q\delta(x)$。此时电势 $\Phi(x)$ 是 $\mathbb{R}^3$ 中基本解的一个倍数。具体而言，$$\Phi(x)=-\frac{q}{4\pi\varepsilon_0|x|}。$$对该电势取梯度，得到这个点电荷产生的电场：$$\vec E(x)=\frac{q}{4\pi\varepsilon_0|x|^2}\cdot\frac{x}{|x|}。$$这个表达式就是库仑定律，它指出电场力与两个点电荷之间距离的平方成反比。这一反平方定律可视为三维空间性质的结果。

## 4.1.2 球对称性论证

由于 $\delta(x)$ 具有旋转不变性，我们设基本解具有径向对称性，即 $\Phi(x)=\Phi(|x|)$。

我们需要一个关于径向对称函数的拉普拉斯算子的引理。

**引理 4.2**：设 $u(x)=u(r)$，其中 $r=|x|$。则$$\Delta u=u''(r)+\frac{d-1}{r}u'(r)。$$

**证明**：由链式法则，有$$
\begin{aligned}
\partial_{x_i}u(x)&=u'(r)\frac{x_i}{r}，\\
\partial_{x_i}^2u(x)
&=u''(r)\cdot(x_i/r)^2+u'(r)(1/r-x_i/r\cdot x_i/r^2)\\
&=u''(r)\cdot\frac{x_i^2}{r^2}+u'(r)\left(\frac1r-\frac{x_i^2}{r^2}\right)。
\end{aligned}
$$

（原文此处第二行写作 $1/r-x_i^2/r^2$，与上一行的表达式不一致，照录。）

对 $i$ 求和，并利用 $\sum_{i=1}^d x_i^2=r^2$，即得所需结果。 $\square$

当 $r\neq0$ 时，基本解满足 $\Delta\Phi=0$，因此$$\Phi''(r)+\frac{d-1}{r}\Phi'(r)=0。$$将其乘以 $r$ 并积分，得到$$r\Phi'(r)+(d-2)\Phi(r)=\text{常数}。$$当 $d=2$ 时，得到 $u'=\text{常数}/r$，从而$$u(r)=a\log r+b。$$显然应取 $b=0$，因为 $\Delta\text{常数}=0$。当 $d\neq2$ 时，由$$\frac{d\Phi}{\text{常数}-(d-2)\Phi}=\frac{dr}{r}$$可解得$$\Phi(r)=ar^{2-d}+b，$$同样取 $b=0$。再由归一化条件$$\int_{\partial B_r}\frac{\partial\Phi}{\partial n}\,dS=-1$$确定常数。于是所有维数中的基本解为$$
\Phi(x)=
\begin{cases}
-\dfrac12|x|，&d=1，\\[6pt]
-\dfrac{1}{2\pi}\log|x|，&d=2，\\[6pt]
\dfrac{1}{d(d-2)\alpha_d}|x|^{2-d}，&d\geq3。
\end{cases}
$$

所有维数下，$\nabla\Phi(x)$ 也有统一的表达式：$$\nabla\Phi(x)=\frac{\partial\Phi(r)}{\partial r}\cdot\frac{x}{|x|}=-\frac1{d\alpha_d}\cdot\frac{x}{|x|^d}。\tag{4.4}$$

# 4.2 泊松核

本节将在特殊区域上构造格林函数。回顾，格林函数满足方程$$-\Delta G(x;y)=\delta(x-y)，\quad x\in\Omega，\qquad G(x;y)=0，\quad x\in\partial\Omega。 \tag{4.5}$$**情形 1：** $\Omega$ 是半空间。$$\Omega=\mathbb{R}^d_+ =\{(x_1,\ldots,x_d):x_1>0\}。$$我们来验证$$G(x;y)=\Phi(x,y)-\Phi(x,\overline y)，$$其中 $\overline y=(-y_1,y_2,\ldots,y_d)$，且 $\Phi(x,y)=\Phi(x-y)$。事实上，首先$$-\Delta G(x;y)=-\Delta_x\Phi(x,y)+\Delta_x\Phi(x,\overline y) =-\Delta_x\Phi(x,y)=\delta(x-y)，$$因为 $x\in\Omega$ 蕴含 $x\neq\overline y\in\Omega^c$。其次，$$G(x_0;y)=\Phi(|x_0-y|)-\Phi(|x_0-\overline y|)=0，\qquad x_0\in\partial\Omega，$$因为 $y$ 与 $\overline y$ 到 $\partial\Omega$ 上任一点的距离相等。

令 $x=(x_1,\widetilde x)$、$z=(z_1,\widetilde z)$，由对称性，有$$u(x)=-\int_{\partial\Omega}\frac{\partial G}{\partial n}(z;x)g(z)\,dz=\int_{\mathbb{R}^{d-1}}2\left.\partial_{z_1}\Phi(z;x)\right|_{z_1=0}g(\widetilde z)\,d\widetilde z。$$利用（4.4），有$$
\begin{aligned}
\left.\partial_{z_1}\Phi(z;x)\right|_{z_1=0}
&=\left.\nabla_z\Phi(z;x)\cdot(1,0,\ldots,0)\right|_{z_1=0}\\
&=\left.-\frac1{d\alpha_d}\frac{z-x}{|z-x|^d}\cdot(1,0,\ldots,0)\right|_{z_1=0}\\
&=\frac1{d\alpha_d}\frac{x_1}{\left[x_1^2+(\widetilde x-\widetilde z)^2\right]^{d/2}}。
\end{aligned}
$$

（原文此处写作 $(\widetilde x-\widetilde z)^2$；后面的泊松核写作 $|\widetilde x-y|^2$，照录。）因此$$u(x)=\int_{\mathbb{R}^{d-1}}\frac{2x_1}{d\alpha_d}\cdot\frac1{\left[x_1^2+|\widetilde x-y|^2\right]^{d/2}}g(y)\,dy。\tag{4.6}$$特别地，在 $d=2$ 时应当能从复分析中认出这个表达式。

因此（原文称为）半平面上的泊松核（Poisson kernel）为$$K(x,y)=\frac{2x_1}{d\alpha_d}\frac1{\left[x_1^2+|\widetilde x-y|^2\right]^{d/2}}，\qquad x\in\mathbb{R}^d,\quad y\in\mathbb{R}^{d-1}。 \tag{4.7}$$（原文此处将 $x$ 的范围写作 $\mathbb{R}^d$，照录。）

**情形 2：** $\Omega=B_R(0)$。我们从一个几何引理开始。对 $y\in\mathbb{R}^d\setminus\{0\}$，令$$\overline y=\frac{R^2}{|y|^2}y。$$

**引理 4.3（阿波罗尼斯圆）**：若 $|x|=R$，则$$\frac{|x-y|}{|x-\overline y|}=\frac{|y|}{R}。$$在 $d=2$ 时，$B_R$ 是以 $y$ 与 $\overline y$ 为两个定点的阿波罗尼斯圆。

**证明**：直接展开平方，得到$$
\begin{aligned}
|x-y|^2-\frac{|y|^2}{R^2}|x-\overline y|^2
&=\left(1-\frac{|y|^2}{R^2}\right)|x|^2
+|y|^2-\frac{|y|^2|\overline y|^2}{R^2}\\
&\quad-2x\cdot\left(y-\frac{|y|^2}{R^2}\overline y\right)\\
&=(R^2-|y|^2)-(R^2-|y|^2)=0。
\end{aligned}
$$

$\square$

现在定义$$G(x,y)=\Phi(|x-y|) -\Phi\left(\frac{|y||x-\overline y|}{R}\right)。$$由引理 4.3，当 $|x|=R$ 时 $G(x,y)=0$，所以边界条件成立。

为了得到拉普拉斯方程的解，需要计算 $\partial G/\partial n$。有$$
\begin{aligned}
\frac{\partial\Phi(x-y)}{\partial x_j}
&=-\frac{1}{d\alpha_d}\frac{x_j-y_j}{|x-y|^d}，\\
\frac{\partial}{\partial x_j}
\Phi\left(\frac{|y|(x-\overline y)}{R}\right)
&=-\frac{1}{d\alpha_d}
\frac{\frac{|y|^2}{R^2}(x_j-\overline y)}
{\left|\frac{|y|}{R}(x-\overline y)\right|^d}\\
&=-\frac{1}{d\alpha_d}
\frac{\frac{|y|^2}{R^2}x_j-y_j}{|x-y|^d}。
\end{aligned}
$$

（原文中间一行写作 $x_j-\overline y$，未给 $\overline y$ 加分量下标；此处保留原式。）

在 $x\in\partial B_R$ 上，单位外法向量为 $n=x/R$。因此$$
\begin{aligned}
\frac{\partial G}{\partial n}(x;y)
&=\sum_{j=1}^d\frac{x_j}{R}
\left[
\frac{\partial\Phi}{\partial x_j}(x-y)
-\frac{\partial}{\partial x_j}
\Phi\left(\frac{|y|(x-\overline y)}{R}\right)
\right]\\
&=-\frac{1}{d\alpha_d|x-y|^d}
\sum_{j=1}^d\frac{x_j}{R}
\left[(x_j-y_j)-\left(\frac{|y|^2}{R^2}x_j-y_j\right)\right]\\
&=-\frac{1}{d\alpha_d|x-y|^dR}
\left(1-\frac{|y|^2}{R^2}\right)\sum_{j=1}^dx_j^2\\
&=-\frac{R^2-|y|^2}{d\alpha_d|x-y|^dR}。
\end{aligned}
$$

所以（4.1）中的解为$$u(y)=\frac{R^2-|y|^2}{d\alpha_dR} \int_{\partial B_R}\frac{g(x)}{|x-y|^d}\,dS(x)， \qquad y\in B_R。$$核函数$$K(x,y)=\frac{R^2-|y|^2}{d\alpha_dR|x-y|^d}$$称为球 $B_R$ 的泊松核。

## 4.2.1 特殊域上的拉普拉斯方程

回顾：若 $G(x,y)$ 是 $\Omega$ 中的格林函数，且 $u\in C^2(\Omega)\cap C(\overline\Omega)$ 满足$$-\Delta u(x)=0，\quad x\in\Omega，\qquad u(x)=g(x)，\quad x\in\partial\Omega，\tag{4.8}$$则$$u(x)=\int_{\partial\Omega}\left(-\frac{\partial G}{\partial n}\right)(x,y)g(y)\,dS(y)。\tag{4.9}$$我们显式计算 $\Omega=\mathbb{R}^d_+$ 和 $B_R(0)$ 上的 $-\partial G/\partial n$，它也称为泊松核。对这些特殊域，表达式（4.9）确实给出拉普拉斯方程（4.9）的唯一解。我们将对 $\Omega=\mathbb{R}^d_+$ 表述以下结论。（原文此处将拉普拉斯方程编号为（4.9），照录。）

**命题 4.4**：设 $g\in C_b(\mathbb{R}^{d-1})$，并令$$u(x)=\int_{\mathbb{R}^{d-1}}K(x,y)g(y)\,dy，$$其中 $K$ 由（4.7）给出，$u$ 是方程（4.8）的唯一有界 $C^\infty$ 解，并且$$\lim_{\mathbb{R}^d_+\ni x\to(0,y)}u(x)=g(y)。 \qquad\forall y\in\mathbb{R}^{d-1}。$$我们暂时略去唯一性的证明，因为它可以由后面第 4.3.2 节讨论的某种形式的最大值原理推出。没有有界性条件时，结论不成立，因为 $\widetilde u(x)=u(x)+kx_1$ 总是另一个解。

**证明**：可直接验证 $\Delta u=0$ 于 $\mathbb{R}^d_+$，因此由命题 4.7，$u\in C^\infty(\mathbb{R}^d_+)$。又因为 $K(x,y)\geq0$ 且 $\int_{\mathbb{R}^{d-1}}K(x,y)\,dy=1$，所以$$|u(x)|\leq\left|\int_{\mathbb{R}^{d-1}}K(x,y)g(y)\,dy\right|\leq\|g\|_{L^\infty}，$$因此 $u$ 有界。

最后验证边界条件。这将由某种逼近恒等元估计得到。取 $y_0\in\mathbb{R}^{d-1}$，写 $x=(x_1,\widetilde x)\in\mathbb{R}^d$。对每个 $\varepsilon>0$，由 $g$ 的连续性，$$
\begin{aligned}
|g(y_0)-u(x)|
&\leq\left|\int_{\mathbb{R}^{d-1}}g(y_0)K(x,y)\,dy
-\int_{\mathbb{R}^{d-1}}g(y)K(x,y)\,dy\right|\\
&\leq\int_{\mathbb{R}^{d-1}}K(x,y)|g(y)-g(y_0)|\,dy\\
&=\int_{|y-y_0|\geq\varepsilon}K(x,y)|g(y)-g(y_0)|\,dy\\
&\quad+\int_{|y-y_0|<\varepsilon}K(x,y)|g(y)-g(y_0)|\,dy\\
&\leq2\|g\|_{L^\infty}\int_{|y-y_0|\geq\varepsilon}K(x,y)\,dy\\
&\quad+\sup_{|y-y_0|<\varepsilon}|g(y)-g(y_0)|。
\end{aligned}
$$

当 $\widetilde x\to y_0$ 时，尾部区域上有$$|\widetilde x-y|\geq\frac12|y_0-y|，\qquad\forall |y-y_0|\geq\varepsilon。$$因此$$
\begin{aligned}
\int_{|y-y_0|\geq\varepsilon}K(x,y)\,dy
&\leq\int_{|y-y_0|\geq\varepsilon}
\frac{2x_1}{d\alpha_d|\widetilde x-y|^d}\,dy\\
&\leq\frac{2^d x_1}{d\alpha_d}
\int_{|y-y_0|\geq\varepsilon}\frac{1}{|y-y_0|^d}\,dy\\
&\leq Cx_1\int_\varepsilon^\infty r^{-2}\,dr
=C_\varepsilon x_1\longrightarrow0，\qquad x_1\to0。
\end{aligned}
$$

所以对每个 $\varepsilon>0$，$$\limsup_{x\to y_0}|g(y_0)-u(x)| \leq\sup_{|y-y_0|<\varepsilon}|g(y)-g(y_0)|。$$由于 $\varepsilon>0$ 任意，且 $g$ 连续，左端必为 $0$，结论得证。

$\square$

**注 4.2**：当 $\Omega=B_R$ 时，由于 $K(x,y)$ 的显式表达式已知，也可以验证$$\lim_{x\to y_0}\int_{\partial B_R\cap\{|y-y_0|\geq\varepsilon\}}K(x,y)\,dy=0。$$如何求一般域上的格林函数？回顾，基本解 $\Phi(x,y)$ 满足$$-\Delta_x\Phi(x,y)=\delta(x-y)。$$格林函数 $G(x;y)$ 需要满足边界条件 $G(x;y)=0$（$x\in\partial\Omega$）。如果能求解$$-\Delta u=0\quad\text{于 }\Omega，\qquad u=\Phi(x,y)\quad\text{于 }\partial\Omega，$$然后令 $G(x,y)=\Phi(x,y)-u(x)$。

## 4.2.2 格林函数的对称性

若已知格林函数 $G$，则狄利克雷问题$$
\begin{cases}
-\Delta u=f，&\text{于 }\Omega，\\
u|_{\partial\Omega}=g
\end{cases}
$$

的解为$$u(x)=\int_\Omega f(y)G(x,y)\,dy +\int_{\partial\Omega} \left(-\frac{\partial G}{\partial n}\right)(x;y)g(y)\,dS(y)。$$格林函数关于 $x,y$ 对称。下面给出形式证明；严谨证明见 [1, 2.2, 定理 13]。

**定理 4.5**：若 $x\neq y$，则 $G(x,y)=G(y,x)$。

**证明**：由于 $-\Delta_xG(x;y)=\delta(x-y)$ 且 $-\Delta_yG(y;x)=\delta(x-y)$，形式上令 $z$ 为积分变量并作分部积分，得到$$
\begin{aligned}
G(x;y)
&=\int_\Omega\delta(x-z)G(z;y)\,dz\\
&=\int_\Omega(-\Delta_zG(z;x))G(z;y)\,dz\\
&=\int_\Omega G(z;x)(-\Delta_zG(z;y))\,dz\\
&\quad-\int_{\partial\Omega}
\frac{\partial G}{\partial_z n}(z;x)G(z;y)\,dS(z)\\
&\quad+\int_{\partial\Omega}
\frac{\partial G}{\partial_z n}(z;y)G(z;x)\,dS(z)\\
&=\int_\Omega G(z;x)\delta(z-y)\,dz\\
&=G(y;x)。
\end{aligned}
$$

这里边界项为 $0$，因为 $G=0$ 于 $\partial\Omega$。$\square$

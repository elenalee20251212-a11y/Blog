---
title: PDE HW3 解答
date: 2026-10-31
tags:
category: mathematics/analysis-topology/pde-note
order: 22
---

# HW3 解答

题目见 [HW3](</D:/Vibe Coding/Book/pde/hw3.pdf>)。“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/pde/PDE-note.pdf>)。初值记为 $\varphi$，区间长度记为 $\ell$；Fourier 变换采用讲义定义 3.2 的 $e^{-2\pi i\xi\cdot x}$ 约定。

## 所用知识与方法

### 1. 热核与 Duhamel 公式

**出处**：讲义第 3.2.1、3.2.2、3.2.3、3.2.6 节。逆变换结论见第 3.2.7 节命题 3.11。

全空间热核满足$$G_t(x)=\frac{e^{-|x|^2/(4t)}}{(4\pi t)^{d/2}}>0，\qquad\int_{\mathbb R^d}G_t=1，\qquad\widehat G_t(\xi)=e^{-4\pi^2t|\xi|^2}。$$可直接引用卷积的 Fourier 公式 $\widehat{f*g}=\widehat f\,\widehat g$，以及 Fourier 变换在 $L^1$ 上的单射性。

**热核逼近初值（直接引用）**：若 $h$ 有界且连续，则 $G_t*h(x)\to h(x)$；若 $h$ 一致连续，则收敛在全空间上一致。另由热核非负、积分为 $1$，有$$|(G_t*h)(x)|\leq\int G_t(x-y)|h(y)|\,dy\leq\|h\|_\infty。$$

**Duhamel 公式（直接引用）**：对下文空间光滑、时间连续的源项，初值为 $\varphi$ 的热方程解由$$u(t)=G_t*\varphi+\int_0^tG_{t-s}*f(s)\,ds$$给出。第 2 题得到具体表达式后再直接验证方程。

### 2. 分离变量与模态方程

**出处**：讲义第 3.3.2 节定理 3.14、第 3.3.3、3.3.4 节。

对齐次热方程令 $u=T(t)X(x)$，则 $T'X=TX''$，分离后得到$$-X''=\lambda X，\qquad T'=-\lambda T，\qquad T(t)=Ce^{-\lambda t}。$$先由边界条件求 $\lambda_n,X_n$，再把初值、源项展开到该组特征函数上。正弦系和包含常数项的余弦系分别是相应 Dirichlet、Neumann 问题的完备正交系，此结论直接引用。例如$$\int_0^\ell\sin\frac{n\pi x}{\ell}\sin\frac{m\pi x}{\ell}\,dx=\frac\ell2\delta_{nm}，\qquad n,m\geq1。$$

若 $u=\sum_nu_n(t)X_n$、$f=\sum_nf_n(t)X_n$，投影得到$$u_n'+\lambda_nu_n=f_n，\qquad u_n(0)=\varphi_n。$$乘以积分因子 $e^{\lambda_nt}$ 后积分，即得$$u_n(t)=e^{-\lambda_nt}\varphi_n+\int_0^te^{-\lambda_n(t-s)}f_n(s)\,ds。$$以下热方程级数在远离 $t=0$ 的紧时间区间上，由指数衰减保证逐项微分、积分合法。

### 3. 最大值原理

**出处**：讲义第 3.4.1 节定理 3.15、第 3.4.3 节定理 3.18。

**可直接引用**：设 $\Omega$ 有界，$w\in C^{1,2}((0,T]\times\Omega)\cap C([0,T]\times\overline\Omega)$。若 $w_t-\Delta w\leq0$，且初始面与侧边界上 $w\leq0$，则整个柱体内 $w\leq0$。比较两个函数时，对它们的差使用这个结论。

## 第 1 题

**原题**：

Recall that the heat kernel on $\mathbb R^d$ is$$G_t(x)=\frac1{(4\pi t)^{d/2}}e^{-|x|^2/(4t)},\qquad t>0.$$

For $\varphi\in\mathcal C_b(\mathbb R^d)$, we define $u(t,x)=(G_t*\varphi)(x)$ for $t>0$ and $u(0,x)=\varphi(x)$.

**(a)** [5 points] (Semigroup property) Prove directly or using the Fourier transform, that$$G_t*G_s=G_{t+s},\qquad t,s>0.$$

**(b)** [5 points] Show that$$\|u(t,\cdot)\|_{L^\infty}\leq\|u(s,\cdot)\|_{L^\infty},\qquad\forall t\geq s\geq0.$$

**[Total for Question 1: 10 points]**

**解答**：

**所用知识**：热核的 Fourier 变换、卷积公式和正性，讲义第 3.2.1–3.2.3 节。

**(a)** 对 $t,s>0$，$$\widehat{G_t*G_s}(\xi)=e^{-4\pi^2t|\xi|^2}e^{-4\pi^2s|\xi|^2}=\widehat G_{t+s}(\xi)。$$由单射性得到几乎处处相等；两边连续，所以$$\boxed{G_t*G_s=G_{t+s}。}$$

**(b)** 当 $t>s>0$ 时，由 (a) 及卷积结合律，$$u(t)=G_{t-s}*(G_s*\varphi)=G_{t-s}*u(s)。$$因此$$|u(t,x)|\leq\int_{\mathbb R^d}G_{t-s}(x-y)|u(s,y)|\,dy\leq\|u(s)\|_\infty。$$取上确界即得$$\boxed{\|u(t)\|_\infty\leq\|u(s)\|_\infty，\qquad t\geq s\geq0。}$$其中 $s=0$ 直接用 $u(t)=G_t*\varphi$，$t=s$ 为等式。上述结合律可用 Fubini，因为 $\varphi$ 有界、两个热核的 $L^1$ 范数均为 $1$。

## 第 2 题

**原题**：

Consider the non-homogeneous heat equation on $\mathbb R^d$

$$
\begin{cases}
u_t=\Delta u+G_{t+1}(x),&x\in\mathbb R^d,\ t>0,\\
u(0,x)=0.
\end{cases}
$$

**(a)** [10 points] Write down the solution using the Duhamel’s principle and simplify the solution to$$u(t,x)=tG_{t+1}(x).$$Verify the answer by direct differentiation.

**(b)** [5 points] Derive the solution if the non-homogeneous term is given by$$f(t,x)=a(t)G_{t+b}(x),\qquad b>0.$$

**[Total for Question 2: 15 points]**

**解答**：

**所用方法**：Duhamel 公式，讲义第 3.2.6 节；热核半群性质，第 1 题 (a)。

**(a)** 初值为零，故$$u(t)=\int_0^tG_{t-s}*G_{s+1}\,ds=\int_0^tG_{t+1}\,ds=\boxed{tG_{t+1}}。$$直接验证：$$u_t=G_{t+1}+t\Delta G_{t+1}=\Delta u+G_{t+1}，\qquad u(0,x)=0。$$

**(b)** 对连续函数 $a$ 及 $b>0$，同理$$u(t)=\int_0^ta(s)G_{t-s}*G_{s+b}\,ds=\boxed{\left(\int_0^ta(s)\,ds\right)G_{t+b}}。$$记括号中的积分为 $A(t)$，则 $u_t=a(t)G_{t+b}+A(t)\Delta G_{t+b}=\Delta u+f$，且初值为零。

## 第 3 题

**原题**：

Consider the heat equation$$
\begin{cases}
u_t=u_{xx},&t>0,\ x\in(0,\pi),\\
u(t,0)=u(t,\pi)=0,&t>0,\\
u(0,x)=x(\pi-x),&x\in(0,\pi).
\end{cases}
$$

**(a)** [5 points] Derive the appropriate eigenfunctions and eigenvalues that appears in the separation of variable method.

**(b)** [5 points] Compute the Fourier coefficients explicitly and show that$$u(t,x)=\frac8\pi\sum_{\substack{n\geq1\\n\ \mathrm{odd}}}\frac{e^{-n^2t}}{n^3}\sin(nx).$$

**(c)** [5 points] What is the leading order behavior of $u(t,x)$ as $t\to\infty$?

*Hint:* compute $\lim_{t\to\infty}e^tu(t,x)$.

**[Total for Question 3: 15 points]**

**解答**：

**所用方法**：分离变量与正弦展开，讲义第 3.3.3 节。

**(a)** 空间特征问题为$$-X''=\lambda X，\qquad X(0)=X(\pi)=0。$$乘以 $X$ 并积分得 $\lambda\int X^2=\int(X')^2$，所以非零特征函数对应 $\lambda>0$。令 $k=\sqrt\lambda$，则 $X=A\sin(kx)+B\cos(kx)$。两端边界条件给出 $B=0$、$k=n$，故$$\boxed{\lambda_n=n^2，\qquad X_n(x)=\sin(nx)，\quad n=1,2,\ldots。}$$相应时间因子为 $e^{-n^2t}$。

**(b)** 初值 $\varphi(x)=x(\pi-x)$ 的正弦系数为$$\varphi_n=\frac2\pi\int_0^\pi x(\pi-x)\sin(nx)\,dx。$$利用端点值为零，分部积分两次：$$\int_0^\pi x(\pi-x)\sin(nx)\,dx=\frac2{n^2}\int_0^\pi\sin(nx)\,dx=\frac{2(1-(-1)^n)}{n^3}。$$所以偶数项为零、奇数项的系数为 $8/(\pi n^3)$，得到$$\boxed{u(t,x)=\frac8\pi\sum_{\substack{n\geq1\\n\text{ 为奇数}}}\frac{e^{-n^2t}}{n^3}\sin(nx)。}$$系数绝对可和，故在 $t=0$ 也一致收敛到给定初值；$t>0$ 时可逐项求导验证热方程和边界条件。

**(c)** 将 $n=1$ 项提出，其余项满足$$\left|e^tu(t,x)-\frac8\pi\sin x\right|\leq\frac8\pi e^{-8t}\sum_{\substack{n\geq3\\n\text{ 为奇数}}}\frac1{n^3}\longrightarrow0。$$因此$$\boxed{e^tu(t,x)\longrightarrow\frac8\pi\sin x}$$在 $[0,\pi]$ 上一致成立，即 $u(t,x)=\frac8\pi e^{-t}\sin x+O(e^{-9t})$。

## 第 4 题

**原题**：

Consider the heat equation with Neumann boundary condition$$
\begin{cases}
u_t=u_{xx},&t>0,\ x\in(0,\ell),\\
u_x(t,0)=u_x(t,\ell)=0,&t>0,\\
u(0,x)=\varphi(x),&x\in(0,\ell),
\end{cases}
$$

where $\varphi\in\mathcal C^1[0,1]$ with $\varphi'(0)=\varphi'(\ell)=0$.

**(a)** [10 points] Prove directly from PDE or using the separation of variable solution, that$$\frac1\ell\int_0^\ell u(t,x)\,dx=\frac1\ell\int_0^\ell\varphi(x)\,dx,\qquad t>0.$$

**(b)** [5 points] Show that$$u(t,\cdot)\longrightarrow\frac1\ell\int_0^\ell\varphi(x)\,dx,\qquad t\to\infty,$$uniformly for $x\in(0,\ell)$.

**[Total for Question 4: 15 points]**

**解答**：

**所用方法**：积分守恒与 Neumann 余弦展开，讲义第 3.3.3 节。题干的 $C^1[0,1]$ 与区间 $(0,\ell)$ 不一致，以下按 $\varphi\in C^1[0,\ell]$ 理解。

**(a)** 在 $x\in(0,\ell)$ 上积分，利用 Neumann 条件，$$\frac d{dt}\int_0^\ell u(t,x)\,dx=\int_0^\ell u_{xx}\,dx=u_x(t,\ell)-u_x(t,0)=0。$$所以$$\boxed{\frac1\ell\int_0^\ell u(t,x)\,dx=\frac1\ell\int_0^\ell\varphi(x)\,dx。}$$

**(b)** 特征问题 $-X''=\lambda X$、$X'(0)=X'(\ell)=0$ 给出常数模态 $X_0=1,\lambda_0=0$，以及$$X_n(x)=\cos\frac{n\pi x}{\ell}，\qquad\lambda_n=\left(\frac{n\pi}{\ell}\right)^2，\quad n\geq1。$$因此$$u(t,x)=\frac1\ell\int_0^\ell\varphi+\sum_{n=1}^\infty a_ne^{-\lambda_nt}\cos\frac{n\pi x}{\ell}，\qquad a_n=\frac2\ell\int_0^\ell\varphi(y)\cos\frac{n\pi y}{\ell}\,dy。$$由于 $|a_n|\leq2\|\varphi\|_\infty$，且 $n^2\geq n$，$$\sup_x\left|u(t,x)-\frac1\ell\int_0^\ell\varphi\right|\leq2\|\varphi\|_\infty\sum_{n=1}^\infty e^{-(n\pi/\ell)^2t}\leq2\|\varphi\|_\infty\frac{e^{-(\pi/\ell)^2t}}{1-e^{-(\pi/\ell)^2t}}\longrightarrow0。$$这证明所要求的一致收敛。

## 第 5 题

**原题**：

[10 points] Use separation of variables and Duhamel’s principle to find the classical solution to the PDE$$
\begin{cases}
u_t=u_{xx}+e^{-4t}\sin(2x)+\sin(3x),&t>0,\ x\in(0,\pi),\\
u(t,0)=u(t,\pi)=0,&t>0,\\
u(0,x)=\sin x,&x\in(0,\pi).
\end{cases}
$$

**[Total for Question 5: 10 points]**

**解答**：

**所用方法**：模态方程与 Duhamel 公式，讲义第 3.3.4 节。

令 $u=\sum_{n\geq1}u_n(t)\sin(nx)$。只有三个非零模态：$$
\begin{aligned}
u_1'+u_1&=0，&u_1(0)&=1，\\
u_2'+4u_2&=e^{-4t}，&u_2(0)&=0，\\
u_3'+9u_3&=1，&u_3(0)&=0。
\end{aligned}
$$

由预备知识的模态公式，$$u_1=e^{-t}，\qquad u_2=\int_0^te^{-4(t-s)}e^{-4s}\,ds=te^{-4t}，\qquad u_3=\int_0^te^{-9(t-s)}\,ds=\frac{1-e^{-9t}}9。$$故经典解为$$\boxed{u(t,x)=e^{-t}\sin x+te^{-4t}\sin(2x)+\frac{1-e^{-9t}}9\sin(3x)。}$$有限项表达式直接满足方程、初值与两端边界条件；唯一性由最大值原理得到。

## 第 6 题

**原题**：

[10 points] Recall the Green’s function on $(0,\ell)$ with Dirichlet boundary condition is$$G(t;x,y)=\frac2\ell\sum_{n=1}^\infty e^{-(n\pi/\ell)^2t}\sin\frac{n\pi x}{\ell}\sin\frac{n\pi y}{\ell},\qquad t>0.$$

Show the semi-group property$$\int_0^\ell G(t;x,z)G(s,z,y)\,dz=G(t+s;x,y),\qquad t,s>0.$$

**[Total for Question 6: 10 points]**

**解答**：

**所用知识**：正弦正交性，讲义第 3.3.3、3.3.4 节。

记 $\lambda_n=(n\pi/\ell)^2$，代入题给 Green 函数并积分：$$
\begin{aligned}
\int_0^\ell G(t;x,z)G(s;z,y)\,dz
&=\frac4{\ell^2}\sum_{n,m\geq1}e^{-\lambda_nt-\lambda_ms}\sin\frac{n\pi x}{\ell}\sin\frac{m\pi y}{\ell}\int_0^\ell\sin\frac{n\pi z}{\ell}\sin\frac{m\pi z}{\ell}\,dz\\
&=\frac2\ell\sum_{n\geq1}e^{-\lambda_n(t+s)}\sin\frac{n\pi x}{\ell}\sin\frac{n\pi y}{\ell}
=G(t+s;x,y)。
\end{aligned}
$$

当 $t,s>0$ 时双重级数绝对一致收敛，因此上面的逐项积分成立。

## 第 7 题

**原题**：

Let $G_t(x)$ be the heat kernel in one dimension. For $x,y\in(0,\ell)$, define$$\widetilde G(t;x,y)=\sum_{k\in\mathbb Z}\bigl[G_t(x-y+2k\ell)-G_t(x+y+2k\ell)\bigr].$$

**(a)** [5 points] Show that $(\partial_t-\partial_{xx})\widetilde G=0$ and $\widetilde G(t;0,y)=\widetilde G(t;\ell,y)=0$ for $t>0$.

**(b)** [5 points] Show that for any $\varphi\in\mathcal C[0,\ell]$ with $\varphi(0)=\varphi(\ell)=0$,$$\lim_{t\to0^+}\int_0^\ell\widetilde G(t;x,y)\varphi(y)\,dy=\varphi(x).$$

*Hint:* you can extend $\varphi$ oddly to $[-\ell,\ell]$ and periodically to $\varphi_1$ on $\mathbb R$ with period $2\ell$, and use the identity $(\widetilde G,\varphi)=G_t*\varphi_1$.

*Remark:* as a consequence, $\widetilde G=G$ is the Green’s function by uniqueness of the heat equation solution. Can you prove this directly?

**[Total for Question 7: 10 points]**

**解答**：

**所用方法**：奇延拓、周期延拓及热核逼近初值，讲义第 3.2.3 节；与第 3.3.4 节的 Green 函数比较。

**(a)** 在任意 $0<\tau\leq t\leq T$、$x,y\in[0,\ell]$ 上，高斯项及所需导数随 $|k|$ 指数衰减，所以题给级数可逐项求导。每项均满足热方程，故 $(\partial_t-\partial_{xx})\widetilde G=0$。

在 $x=0$，由高斯函数的偶性及 $k\mapsto-k$，$$\sum_kG_t(-y+2k\ell)=\sum_kG_t(y+2k\ell)。$$在 $x=\ell$，由偶性及 $k\mapsto-k-1$，$$\sum_kG_t(\ell-y+2k\ell)=\sum_kG_t(\ell+y+2k\ell)。$$因此两端均有 $\widetilde G=0$。

**(b)** 将 $\varphi$ 奇延拓到 $[-\ell,\ell]$，再作 $2\ell$ 周期延拓，记为 $\varphi_1$。因为 $\varphi(0)=\varphi(\ell)=0$，该延拓连续、有界且一致连续。将实轴分成 $[2k\ell,2k\ell+\ell]$ 和 $[2k\ell-\ell,2k\ell]$，分别令 $z=2k\ell+y$、$z=2k\ell-y$，得到$$
\begin{aligned}
(G_t*\varphi_1)(x)
&=\sum_{k\in\mathbb Z}\int_0^\ell\bigl[G_t(x-y-2k\ell)-G_t(x+y-2k\ell)\bigr]\varphi(y)\,dy\\
&=\int_0^\ell\widetilde G(t;x,y)\varphi(y)\,dy。
\end{aligned}
$$

第二行将 $k$ 换成 $-k$；分解、求和合法，因为 $\int G_t(x-z)|\varphi_1(z)|\,dz\leq\|\varphi_1\|_\infty$。由热核逼近初值，$$\boxed{\int_0^\ell\widetilde G(t;x,y)\varphi(y)\,dy\longrightarrow\varphi(x)}$$且收敛在 $[0,\ell]$ 上一致。

**直接证明 $\widetilde G=G$**：令 $K_t(z)=\sum_kG_t(z+2k\ell)$。它是 $2\ell$ 周期函数，第 $n$ 个 Fourier 系数为$$\frac1{2\ell}\int_{-\ell}^\ell K_t(z)e^{-in\pi z/\ell}\,dz=\frac1{2\ell}\int_{\mathbb R}G_t(z)e^{-in\pi z/\ell}\,dz=\frac1{2\ell}e^{-(n\pi/\ell)^2t}。$$因此其绝对一致收敛的 Fourier 级数为$$K_t(z)=\frac1{2\ell}+\frac1\ell\sum_{n=1}^\infty e^{-(n\pi/\ell)^2t}\cos\frac{n\pi z}{\ell}。$$代入 $\widetilde G=K_t(x-y)-K_t(x+y)$，再用 $\cos(A-B)-\cos(A+B)=2\sin A\sin B$，恰好得到题给的 $G$。

## 第 8 题

**原题**：

Let $u$ be a classical solution of$$
\begin{cases}
u_t=u_{xx},&t>0,\ x\in(0,\ell),\\
u(t,0)=u(t,\ell)=0,&t>0,\\
u(0,x)=\varphi(x),&x\in(0,\ell),
\end{cases}
$$

where $\varphi\in\mathcal C[0,\ell]$ and $\varphi(0)=\varphi(\ell)=0$.

**(a)** [5 points] Assume first that for constant $C$,$$|\varphi(x)|\leq C\sin\frac{\pi x}{\ell}.$$Without using Fourier series or Green’s function, prove that$$|u(t,x)|\leq Ce^{-\pi^2t/\ell^2}\sin\frac{\pi x}{\ell},\qquad t>0,\ x\in(0,\ell).$$

*Hint:* $v(t,x)=Ce^{-\pi^2t/\ell^2}\sin\frac{\pi x}{\ell}$ is a solution to the heat equation. Use maximum principle on $\pm u-v$.

**(b)** [5 points] Assume that $\varphi\in\mathcal C^1[0,\ell]$ with $\varphi(0)=\varphi(\ell)=0$. Show that there is a constant $C>0$ such that$$|\varphi(x)|\leq C\sin\frac{\pi x}{\ell}.$$

**(c)** [5 points] Assume $\varphi\geq0$. Extend $\varphi$ by zero to $\mathbb R$ and let$$U(t,x)=(G_t*\varphi)(x).$$Use the maximum principle to show that$$0\leq u(t,x)\leq U(t,x),\qquad t>0,\ x\in(0,\ell).$$That is, the Dirichlet boundary condition makes the solution smaller.

**[Total for Question 8: 15 points]**

**解答**：

**所用方法**：最大值原理和比较原理，讲义第 3.4.1、3.4.3 节。本题 (a) 不使用 Fourier 级数或 Green 函数。

**(a)** 令$$v(t,x)=Ce^{-\pi^2t/\ell^2}\sin\frac{\pi x}{\ell}。$$直接求导有 $v_t=v_{xx}$。固定任意 $T>0$，对 $\pm u-v$，初值由假设不大于零，两端边界为零，且满足齐次热方程。最大值原理给出 $\pm u-v\leq0$，所以$$\boxed{|u(t,x)|\leq Ce^{-\pi^2t/\ell^2}\sin\frac{\pi x}{\ell}。}$$因 $T$ 任意，结论对所有 $t>0$ 成立。

**(b)** 由 $\varphi(0)=\varphi(\ell)=0$ 及中值定理，$$|\varphi(x)|\leq\|\varphi'\|_\infty\min\{x,\ell-x\}。$$正弦在 $[0,\pi/2]$ 上位于两端连线之上，再利用对称性，有$$\sin\frac{\pi x}{\ell}\geq\frac2\ell\min\{x,\ell-x\}。$$所以可取 $C=\frac\ell2\|\varphi'\|_\infty$；若 $\varphi\equiv0$，任取 $C>0$ 即可。

**(c)** 把 $\varphi$ 零延拓到实轴，仍记为 $\varphi$ . 由端点值为零，延拓连续且非负。热核的正性给出 $U=G_t*\varphi\geq0$。对 $-u$ 用最大值原理，得 $u\geq0$；再对 $u-U$ 使用：它满足齐次热方程，初值为零，两端边界为 $-U\leq0$，所以$$\boxed{0\leq u(t,x)\leq U(t,x)}$$

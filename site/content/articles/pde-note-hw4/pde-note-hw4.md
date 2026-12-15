---
title: PDE HW4 解答
date: 2026-10-31
tags:
category: mathematics/analysis-topology/pde-note
order: 23
---

# HW4 解答

题目见 [HW4](</D:/Vibe Coding/Book/pde/hw4.pdf>)。“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/pde/PDE-note.pdf>)。记 $\Omega_T=(0,T]\times\Omega$，$\overline{\Omega_T}=[0,T]\times\overline\Omega$，$\partial_p\Omega_T=(\{0\}\times\overline\Omega)\cup([0,T]\times\partial\Omega)$。抛物边界包含初始面和侧边界，不包含顶面内部。各题沿用题设的经典解正则性。

## 所用知识

**无零阶项的最大值原理**（讲义第 3.4.1 节定理 3.15、第 3.4.4 节定理 3.22）：若 $\Omega$ 有界、$h\in C^{1,2}(\Omega_T)\cap C(\overline{\Omega_T})$，且$$h_t-\sum_{i,j}a_{ij}h_{x_ix_j}-\sum_i b_ih_{x_i}\leq0，$$其中 $A=(a_{ij})$ 对称半正定，则最大值在抛物边界上取得。不等式反向时，最小值在抛物边界上取得。第 1 题证明含零阶项时所需的版本。

**分部积分与能量**（讲义第 1.1.4 节引理 1.3、第 3.5 节）：在区间上，$$\int_0^\ell uu_{xx}\,dx=[uu_x]_0^\ell-\int_0^\ell u_x^2\,dx，\qquad\int_0^\ell uu_t\,dx=\frac12\frac d{dt}\int_0^\ell u^2\,dx。$$因此乘方程以 $u$，可把扩散项变成 $\int u_x^2$；边界项须按边界条件计算。

**乘积项的吸收**：估计乘积前，先确定左端哪一项可以吸收它，以及可用的系数，再选择 Young 不等式的参数：$$|ab|\leq\delta a^2+\frac1{4\delta}b^2，\qquad\delta>0。$$参数应保证移项后左端仍保留所需的正项。

**Gronwall 不等式**（讲义第 3.5 节引理 3.26）：若 $E\geq0$ 可微、常数 $a\geq0$、$F\geq0$ 可积，且 $E'\leq aE+F$，则$$E(t)\leq e^{at}E(0)+\int_0^te^{a(t-s)}F(s)\,ds。$$能量估计的标准顺序是：先舍去非负的扩散项，用此式估计 $E$；再代回原能量不等式，积分得到扩散项的估计。

## 第 1 题

**原题**：

Consider the following parabolic operator:$$\mathcal L_t h:=\sum_{i,j=1}^d a_{i,j}(t,x)h_{x_i x_j}+\sum_{i=1}^d b_i(t,x)h_{x_i}-c(t,x)h,$$where $A=(a_{ij})$ is symmetric positive semidefinite for every $(t,x)$. Let $\Omega$ be a bounded domain.

**(a)** [10 points] Let $u\in\mathcal C^{1,2}(\Omega_T)\cap\mathcal C(\overline{\Omega_T})$. Assume that $(\partial_t-\mathcal L_t)u\leq0$ in $\Omega_T$. Assume that $c\geq0$. Show that$$\max_{\overline{\Omega_T}}u\leq\max\left(0,\max_{\partial_p\Omega_T}u\right).$$

**(b)** [5 points] Assume that $c(t,x)\geq-K$ where $K>0$. Show that$$\max_{\overline{\Omega_t}}u\leq e^{Kt}\max\left(0,\max_{\partial_p\Omega_t}u\right).$$

*Hint:* consider $v(t,x)=e^{-Kt}u(t,x)$.

**(c)** [5 points] Assume that $u\in\mathcal C^{1,2}(\Omega_T)\cap\mathcal C(\overline{\Omega_T})$ is the classical solution to$$
\begin{cases}
u_t=\mathcal L_tu+f(t,x),&(t,x)\in\Omega_T,\\
u(t,x)=0,&t>0,\ x\in\partial\Omega,\\
u(0,x)=\phi(x),&x\in\Omega.
\end{cases}
$$

Show that$$\sup_{x\in\Omega}|u(t,x)|\leq e^{Kt}\|\phi\|_{L^\infty}+\frac{e^{Kt}-1}{K}\|f\|_{L^\infty}.$$

*Hint:* apply maximum principle to $w(t)\pm u(t,x)$ where $w(t)$ is the RHS.

**[Total for Question 1: 20 points]**

**解答**：

**出处**：讲义第 3.4.1、3.4.4 节。

沿用题设$$L_th=\sum_{i,j=1}^da_{ij}h_{x_ix_j}+\sum_{i=1}^db_ih_{x_i}-ch。$$

**(a)** 若 $u$ 在 $(t^*,x^*)\in\Omega_T$ 取得正的最大值，则 $(u_{x_ix_j})$ 半负定，而 $A$ 半正定，所以 $\sum a_{ij}u_{x_ix_j}\leq0$。同时 $\nabla u=0$、$u_t\geq0$。这里顶面 $t^*=T$ 处的时间导数由左侧差商判断，仍非负。因此$$0\geq(\partial_t-L_t)u\geq cu\geq0。$$当 $c=0$ 时，这还不能产生矛盾，须把方程不等式变严格。

取 $v=u-\varepsilon t$。由于 $c\geq0$，$$ (\partial_t-L_t)v=(\partial_t-L_t)u-\varepsilon-c\varepsilon t<0。$$若 $v$ 的正最大值在 $\Omega_T$ 内取得，同样的极值点判断给出 $(\partial_t-L_t)v\geq cv\geq0$，矛盾。故 $v$ 的正最大值只能在抛物边界取得；若最大值非正，所需估计自然成立。于是$$\max_{\overline{\Omega_T}}v\leq\max\left\{0,\max_{\partial_p\Omega_T}v\right\}\leq\max\left\{0,\max_{\partial_p\Omega_T}u\right\}。$$由 $|u-v|\leq\varepsilon T$，$v\to u$ 一致收敛。令 $\varepsilon\downarrow0$，得到$$\boxed{\max_{\overline{\Omega_T}}u\leq\max\left\{0,\max_{\partial_p\Omega_T}u\right\}。}$$

**(b)** 现在 $c\geq-K$。乘上 $e^{-Kt}$，可把零阶系数提高 $K$：令 $v=e^{-Kt}u$，代入得到$$v_t-\sum a_{ij}v_{x_ix_j}-\sum b_iv_{x_i}+(c+K)v=e^{-Kt}(\partial_t-L_t)u\leq0。$$因 $c+K\geq0$，可以用 (a)。在柱体 $\Omega_t$ 的抛物边界上，$v(s,x)\leq M_t:=\max\{0,\max_{\partial_p\Omega_t}u\}$，所以整个闭柱体上 $v\leq M_t$。乘回 $e^{Ks}$，并用 $0\leq s\leq t$、$M_t\geq0$，得到$$\boxed{\max_{\overline{\Omega_t}}u\leq e^{Kt}\max\left\{0,\max_{\partial_p\Omega_t}u\right\}。}$$

**(c)** 记 $F=\|f\|_{L^\infty(\Omega_T)}$、$\Phi=\|\varphi\|_\infty$。寻找只依赖时间的非负函数 $w$，使它支配 $u$ 和 $-u$。因为 $c\geq-K$，只要令 $w'-Kw=F$、$w(0)=\Phi$，就能保证$$ (\partial_t-L_t)w=w'+cw=F+(K+c)w\geq F。$$解这个一阶方程，得到$$w(t)=e^{Kt}\Phi+\frac{e^{Kt}-1}{K}F。$$因此 $h=w\pm u$ 满足 $(\partial_t-L_t)h\geq F\pm f\geq0$；初始面上 $h=\Phi\pm\varphi\geq0$，侧边界上 $h=w\geq0$。对 $-h$ 用 (b)，得 $h\geq0$，即$$\boxed{\sup_{x\in\Omega}|u(t,x)|\leq e^{Kt}\|\varphi\|_\infty+\frac{e^{Kt}-1}{K}\|f\|_{L^\infty(\Omega_T)}。}$$

## 第 2 题

**原题**：

Let$$\mathcal Lu=\Delta u+\sum_{i=1}^d b_i(x)u_{x_i},$$where $b_i$ are bounded and continuous. Let $u\in\mathcal C^{1,2}\bigl((0,\infty)\times\mathbb R^d\bigr)\cap\mathcal C\bigl([0,\infty)\times\mathbb R^d\bigr)$. Assume that $u_t-\mathcal Lu\leq0$ for $t>0$, $u(0,x)\leq0$, and$$|u(t,x)|\leq K(1+|x|^p),\qquad0\leq p<2.$$

**(a)** [5 points] Show that there exists $C>0$ such that$$(\partial_t-\mathcal L)\bigl(e^{Ct}(1+|x|^2)\bigr)\geq0.$$

**(b)** [5 points] Show that $u\leq0$.

*Hint:* apply maximum principle on $u_\varepsilon(t,x)=u(t,x)-\varepsilon e^{Ct}(1+|x|^2)$ on a sufficiently large ball $B_R$.

**[Total for Question 2: 10 points]**

**解答**：

**出处**：讲义第 3.4.2 节。全空间没有侧边界，先减去增长快于 $u$ 的函数，使大球的侧边界值非正，再用有界域最大值原理。

记 $B=\sup_x|b(x)|$。

**(a)** 对 $\psi(t,x)=e^{Ct}(1+|x|^2)$，有$$ (\partial_t-L)\psi=e^{Ct}\bigl[C(1+|x|^2)-2d-2b(x)\cdot x\bigr]。$$由 $2|b\cdot x|\leq B(1+|x|^2)$，取 $C=2d+B$ 即使右端非负。

**(b)** 固定 $T>0$、$\varepsilon>0$，令 $u_\varepsilon=u-\varepsilon\psi$。它满足 $(\partial_t-L)u_\varepsilon\leq0$，初始值也非正。要在球 $B_R$ 上使用最大值原理，只剩侧边界需要处理。由于 $p<2$，$K(1+R^p)/(1+R^2)\to0$，所以充分大的 $R$ 总满足$$u_\varepsilon(t,x)\leq K(1+R^p)-\varepsilon e^{Ct}(1+R^2)\leq0，\qquad |x|=R。$$于是最大值原理给出 $u_\varepsilon\leq0$ 于 $[0,T]\times B_R$。

对每个固定的 $(t,x)$ 和每个 $\varepsilon>0$，都能把上述 $R$ 取得大于 $|x|$，从而$$u(t,x)\leq\varepsilon e^{Ct}(1+|x|^2)。$$固定这个点，令 $\varepsilon\downarrow0$，得 $u(t,x)\leq0$。由 $T$ 任意，$\boxed{u\leq0}$。

## 第 3 题

**原题**：

Let $F:\mathbb R\to\mathbb R$ be a global Lipschitz function with constant $L$, that is $|F(x)-F(y)|\leq L|x-y|$. Let $u,v$ be classical solutions to $z_t-\Delta z=F(z)$ on a bounded domain $\Omega$ with zero Dirichlet boundary condition.

**(a)** [5 points] Let $w=u-v$. Show that$$w_t-\Delta w=c(t,x)w,$$for some function $|c(t,x)|\leq L$.

**(b)** [5 points] Show that$$\sup_{x\in\Omega}|u(t,x)-v(t,x)|\leq e^{Lt}\sup_{x\in\Omega}|u(0,x)-v(0,x)|.$$

**(c)** [5 points] Prove the comparison principle:$$u(0,x)\leq v(0,x)\quad\Longrightarrow\quad u(t,x)\leq v(t,x).$$

**[Total for Question 3: 15 points]**

**解答**：

**所用知识**：讲义第 3.4.3、3.4.4 节。含非负零阶项的最大值原理是：若 $h_t-\Delta h+qh\leq0$、$q\geq0$，则 $\max_{\overline{\Omega_T}}h\leq\max\{0,\max_{\partial_p\Omega_T}h\}$。比较两个解时先相减，Lipschitz 条件把非线性项变成有界系数乘以差。

**(a)** 令 $w=u-v$，则 $w_t-\Delta w=F(u)-F(v)$。取$$c(t,x)=\begin{cases}\dfrac{F(u)-F(v)}{u-v},&u\ne v,\\0,&u=v。\end{cases}$$在 $u=v$ 处两边都为零；其余各点由 Lipschitz 条件有 $|c|\leq L$。所以$$\boxed{w_t-\Delta w=cw，\qquad|c|\leq L。}$$此 $c$ 可能不连续，但下面的最大值原理证明只用其点值和符号，仍然成立。

**(b)** 系数 $c$ 至多带来速率为 $L$ 的增长，令 $\widetilde w=e^{-Lt}w$ 消去这一增长。代入方程得到$$\widetilde w_t-\Delta\widetilde w+(L-c)\widetilde w=0，\qquad L-c\geq0。$$对 $\widetilde w$ 和 $-\widetilde w$ 使用上述最大值原理：侧边界为零，初始值的绝对值不超过 $\|w(0)\|_\infty$，所以 $|\widetilde w|\leq\|w(0)\|_\infty$。故$$\boxed{\sup_{x\in\Omega}|u(t,x)-v(t,x)|\leq e^{Lt}\sup_{x\in\Omega}|u(0,x)-v(0,x)|。}$$

**(c)** 若 $u(0,x)\leq v(0,x)$，则 $\widetilde w$ 的初始面和侧边界值均非正。同一最大值原理给出 $\widetilde w\leq0$，乘回正数 $e^{Lt}$，得 $\boxed{u\leq v}$。

也可用前题快速解决：$w_t-\Delta w-cw=0$ 的零阶系数 $-c\geq-L$，对 $w$ 和 $-w$ 直接用第 1 题 (b)，即得稳定性；只对 $w$ 使用便得比较原理。$L=0$ 时用第 1 题 (a)。

## 第 4 题

**原题**：

[10 points] Let $\Omega$ be a bounded domain and let $u,v\in\mathcal C^{1,2}\bigl((0,\infty)\times\Omega\bigr)\cap\mathcal C\bigl([0,\infty)\times\overline\Omega\bigr)$ solve$$u_t+H(\nabla u)=\Delta u,\qquad v_t+|\nabla v|^2=\Delta v,$$in $\Omega_T$ with zero Dirichlet boundary condition, where $H:\mathbb R^d\to\mathbb R$ satisfies $H(p)\geq|p|^2$.

Assume that $u(0,x)\leq v(0,x)$. Show that$$u(t,x)\leq v(t,x).$$

*Hint:* for $T>0$, consider $(t^*,x^*)=\operatorname*{arg\,max}_{\overline{\Omega_T}}(u-v-\varepsilon t)$ and show that $(t^*,x^*)\notin\Omega_T$.

**[Total for Question 4: 10 points]**

**解答**：

**出处**：讲义第 3.4.1、3.4.3 节的极值点比较方法。

$H(p)\geq|p|^2$ 只能比较同一个梯度处的值。因此考虑 $u-v$ 的最大值点：在那里 $\nabla u=\nabla v$。为使最终不等式严格，减去 $\varepsilon t$；它不改变空间梯度。

固定 $T>0$，令 $h=u-v-\varepsilon t$。初始面和侧边界上 $h\leq0$。若 $h$ 有正最大值，则在相应的 $(t^*,x^*)\in\Omega_T$，有 $h_t\geq0$、$\Delta h\leq0$、$\nabla u=\nabla v$。但原方程给出$$h_t-\Delta h=-H(\nabla u)+|\nabla v|^2-\varepsilon\leq-\varepsilon<0，$$与左端非负矛盾。故 $u-v\leq\varepsilon t$。令 $\varepsilon\downarrow0$，再由 $T$ 任意，得 $\boxed{u\leq v}$。

## 第 5 题

**原题**：

Let $\Omega=(0,\ell)$.

**(a)** [10 points] Let $u\in\mathcal C^{1,2}(\Omega_T)\cap\mathcal C^{0,1}(\overline{\Omega_T})$ satisfy$$
\begin{cases}
u_t-u_{xx}\geq0,&(t,x)\in\Omega_T,\\
u|_{t=0}\geq0,&x\in\Omega,\\
u(t,0)\geq0,&t>0,\\
u_x(t,\ell)\geq0,&t>0.
\end{cases}
$$

Show that $u\geq0$ on $\overline{\Omega_T}$.

**(b)** [5 points] Let $u\in\mathcal C^{1,2}(\Omega_T)\cap\mathcal C^{0,1}(\overline{\Omega_T})$ satisfy$$
\begin{cases}
u_t-u_{xx}=f,&(t,x)\in\Omega_T,\\
u|_{t=0}=\varphi,&x\in\Omega,\\
u(t,0)=0,&t>0,\\
u_x(t,\ell)=g(t),&t>0,
\end{cases}
$$

where $f,\varphi,g$ are bounded, continuous functions in their domains. Show that$$\max_{\overline{\Omega_T}}|u|\leq C(T+1)(F+G+\Phi)$$for some constant $C$ depending only on $\ell$, where $F=\sup|f|$, $G=\sup|g|$ and $\Phi=\sup|\varphi|$.

*Hint:* consider $v(t,x)=u(t,x)+\varepsilon(1+t+x)$ and its point of minimum.

**[Total for Question 5: 15 points]**

**解答**：

**出处**：讲义第 3.4.1 节最小值原理、第 3.4.3 节混合边界条件的处理。

**(a)** 热方程的最小值原理已保证最小值在抛物边界取得。初始面和左端的值都非负，只须排除右端的负最小值。

取 $v=u+\varepsilon x$，使右端导数严格为正，同时保留其他条件：$$v_t-v_{xx}\geq0，\qquad v(0,x)\geq0，\qquad v(t,0)\geq0，\qquad v_x(t,\ell)=u_x(t,\ell)+\varepsilon>0。$$由最小值原理，若 $v$ 有负值，则它的负最小值必在某个 $(t^*,\ell)$ 取得。但右端最小值要求$$v_x(t^*,\ell)=\lim_{h\downarrow0}\frac{v(t^*,\ell)-v(t^*,\ell-h)}h\leq0，$$与 $v_x(t,\ell)>0$ 矛盾。因此 $v\geq0$，即 $u\geq-\varepsilon x$。令 $\varepsilon\downarrow0$，得 $\boxed{u\geq0}$。

**(b)** 记 $F=\sup|f|$、$G=\sup|g|$、$\Phi=\sup|\varphi|$。用 $Ft$ 控制方程右端，用 $Gx$ 控制右端导数，用 $\Phi$ 控制初值，取 $w=Ft+Gx+\Phi$。于是 $w\pm u$ 满足$$
\begin{aligned}
(\partial_t-\partial_{xx})(w\pm u)&=F\pm f\geq0，\\
(w\pm u)(0,x)&=Gx+\Phi\pm\varphi(x)\geq0，\\
(w\pm u)(t,0)&=Ft+\Phi\geq0，\\
\partial_x(w\pm u)(t,\ell)&=G\pm g(t)\geq0。
\end{aligned}
$$

由 (a)，$w\pm u\geq0$，所以$$\boxed{\max_{\overline{\Omega_T}}|u|\leq FT+G\ell+\Phi\leq\max\{1,\ell\}(T+1)(F+G+\Phi)。}$$

## 第 6 题

**原题**：

[10 points] Let $\Omega=(0,\ell)$. Suppose that $u\in\mathcal C^{1,2}(\Omega_T)\cap\mathcal C^{0,1}(\overline{\Omega_T})$ solves$$
\begin{cases}
u_t-u_{xx}=f(t,x),&(t,x)\in\Omega_T,\\
u(0,x)=0,&x\in[0,\ell],\\
-u_x+\alpha u=0,&t>0,\ x=0,\\
u_x+\beta u=0,&t>0,\ x=\ell,
\end{cases}
$$

where $\alpha,\beta\geq0$ are constants. Show that$$\sup_{0\leq t\leq T}\int_0^\ell u^2(t,x)\,dx+\int_0^T\int_0^\ell u_x^2(t,x)\,dx\,dt\leq C\int_0^T\int_0^\ell f^2(t,x)\,dx\,dt,$$for some constant $C$ depending only on $T$.

**[Total for Question 6: 10 points]**

**解答**：

**出处**：讲义第 1.1.4、3.5 节。乘以 $u$ 后，Robin 边界条件给出非负边界项；先估计 $\int u^2$，再由能量不等式估计 $\int_0^T\int u_x^2$。

记 $E(t)=\int_0^\ell u^2\,dx$、$D(t)=\int_0^\ell u_x^2\,dx$、$F(t)=\int_0^\ell f(t,x)^2\,dx$。乘方程以 $u$ 并积分，得到$$\frac12E'+D-[uu_x]_0^\ell=\int_0^\ell fu\,dx。$$由 $u_x(t,0)=\alpha u(t,0)$、$u_x(t,\ell)=-\beta u(t,\ell)$，有$$[uu_x]_0^\ell=-\alpha u(t,0)^2-\beta u(t,\ell)^2。$$这两项移到左边后非负；再用 $2fu\leq f^2+u^2$，得$$E'+2D\leq E+F，\qquad E(0)=0。$$

先估计 $E$。舍去非负的 $2D$，有 $E'\leq E+F$。记 $H=\int_0^TF(s)\,ds$，由 Gronwall 不等式，$$E(t)\leq\int_0^te^{t-s}F(s)\,ds\leq e^tH，\qquad 0\leq t\leq T。$$所以 $\sup_{0\leq t\leq T}E(t)\leq e^TH$。

再估计梯度项。将原不等式 $E'+2D\leq E+F$ 在 $[0,T]$ 上积分，用 $E(0)=0$、$E(T)\geq0$ 及刚得到的 $E(t)$ 上界，得到$$2\int_0^TD(t)\,dt\leq\int_0^TE(t)\,dt+H-E(T)\leq H\int_0^Te^t\,dt+H=e^TH。$$两项相加，得$$\boxed{\sup_{0\leq t\leq T}\int_0^\ell u^2\,dx+\int_0^T\int_0^\ell u_x^2\,dx\,dt\leq\frac32e^T\int_0^T\int_0^\ell f^2\,dx\,dt。}$$常数只依赖 $T$。

## 第 7 题

**原题**：

[10 points] Let $\Omega=(0,\ell)$ and $b,c\in\mathcal C(\overline{\Omega_T})$. Suppose that $u\in\mathcal C^{1,2}(\Omega_T)\cap\mathcal C^{0,1}(\overline{\Omega_T})$ solves$$
\begin{cases}
u_t-u_{xx}+b(t,x)u_x+c(t,x)u=0,&(t,x)\in\Omega_T,\\
u(0,x)=\varphi(x),&x\in[0,\ell],\\
u(t,0)=u(t,\ell)=0,&t\in[0,T].
\end{cases}
$$

Show that$$\sup_{0\leq t\leq T}\int_0^\ell u^2(t,x)\,dx+\int_0^T\int_0^\ell u_x^2(t,x)\,dx\,dt\leq C\int_0^\ell\varphi^2(x)\,dx,$$for some constant $C$ depending only on $T$, $\beta$ and $\gamma$, where$$\beta=\sup_{\overline{\Omega_T}}|b(t,x)|,\qquad\gamma=\sup_{\overline{\Omega_T}}|c(t,x)|.$$

**[Total for Question 7: 10 points]**

**解答**：

**出处**：讲义第 3.5 节。$b$ 只连续，直接用 Young 不等式估计 $buu_x$，不对 $b$ 求导。先用左端的一部分扩散项吸收乘积，再按“估计 $E$、代回估计梯度”的顺序处理。

记 $E(t)=\int_0^\ell u^2\,dx$、$D(t)=\int_0^\ell u_x^2\,dx$。乘方程以 $u$ 并积分，两端 $u=0$ 使边界项消失，得到$$\frac12E'+D=-\int_0^\ell buu_x\,dx-\int_0^\ell cu^2\,dx。$$

先看如何处理漂移项。若直接提出 $\beta$ 后用 $|uu_x|\leq(u^2+u_x^2)/2$，会得到$$\left|\int_0^\ell buu_x\,dx\right|\leq\frac\beta2(E+D)。$$这个不等式本身成立，但移项后 $D$ 的系数是 $1-\beta/2$；题设没有限制 $\beta$ 的大小，不能保证这个系数为正。

因此先把右端 $D$ 的系数限定为 $1/2$，留下另一半在左端。对 $|u_x|$ 和 $\beta|u|$ 使用 Young 不等式，得到$$|buu_x|\leq\beta|u||u_x|\leq\frac12u_x^2+\frac{\beta^2}{2}u^2。$$这里的 $\beta^2$ 来自将 $\beta$ 放入被平方的 $\beta|u|$ 中，以保证 $u_x^2$ 的系数不随 $\beta$ 增大。又 $-cu^2\leq\gamma u^2$，故积分并吸收 $D/2$ 后，有$$E'+D\leq aE，\qquad a=\beta^2+2\gamma，\qquad E(0)=\int_0^\ell\varphi^2\,dx。$$

先舍去 $D\geq0$，由 Gronwall 不等式得到$$E(t)\leq e^{at}E(0)，\qquad\sup_{0\leq t\leq T}E(t)\leq e^{aT}E(0)。$$再对原不等式 $E'+D\leq aE$ 积分，代入这个上界：$$
\begin{aligned}
\int_0^TD(t)\,dt
&\leq E(0)-E(T)+a\int_0^TE(t)\,dt\\
&\leq E(0)+E(0)\int_0^Tae^{at}\,dt
=e^{aT}E(0)。
\end{aligned}
$$

两项相加，得$$\boxed{\sup_{0\leq t\leq T}\int_0^\ell u^2\,dx+\int_0^T\int_0^\ell u_x^2\,dx\,dt\leq2e^{(\beta^2+2\gamma)T}\int_0^\ell\varphi^2\,dx。}$$常数只依赖 $T,\beta,\gamma$。

## 第 8 题

**原题**：

Let $f\in\mathcal C^2(\mathbb R^3)$ be supported on $B_1(0)$.

**(a)** [5 points] Use the fundamental solution in $\mathbb R^3$ to find a solution to the equation$$
\begin{cases}
-\Delta u(x)=f(x),&x\in\mathbb R^3,\\
\displaystyle\lim_{|x|\to\infty}u(x)=0.
\end{cases}
$$

(You can leave the answer as an integral.)

**(b)** [5 points] Show that $u(x)=\frac c{|x|}+O(|x|^{-2})$ for $|x|$ large, and determine the constant $c$.

*Remark:* the physical interpretation is that at large distance, charges supported in a ball look like a point charge.

**[Total for Question 8: 10 points]**

**解答**：

**所用知识**：讲义第 4.1 节定理 4.1：若 $f\in C_c^2(\mathbb R^3)$，则 $\Phi*f\in C^2(\mathbb R^3)$ 且 $-\Delta(\Phi*f)=f$，其中 $\Phi(x)=1/(4\pi|x|)$。

**(a)** 由基本解定理，取$$\boxed{u(x)=\frac1{4\pi}\int_{B_1(0)}\frac{f(y)}{|x-y|}\,dy。}$$只须另验无穷远条件。由 $|x-y|\geq|x|-1$，$$|u(x)|\leq\frac{\|f\|_{L^1}}{4\pi(|x|-1)}\longrightarrow0，\qquad |x|\to\infty。$$

**(b)** 当 $|x|$ 很大时，$y$ 限制在单位球内，主项应将 $1/|x-y|$ 换成 $1/|x|$。其误差由反三角不等式控制：$$\left|\frac1{|x-y|}-\frac1{|x|}\right|\leq\frac{|y|}{|x|\,|x-y|}\leq\frac1{|x|(|x|-1)}。$$因此，记 $c=(4\pi)^{-1}\int_{B_1(0)}f(y)\,dy$，有$$\left|u(x)-\frac c{|x|}\right|\leq\frac{\|f\|_{L^1}}{4\pi|x|(|x|-1)}=O(|x|^{-2})。$$故$$\boxed{u(x)=\frac c{|x|}+O(|x|^{-2})，\qquad c=\frac1{4\pi}\int_{B_1(0)}f(y)\,dy。}$$

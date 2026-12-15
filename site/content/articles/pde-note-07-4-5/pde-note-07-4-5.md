---
title: Honor PDE 课程讲义 - 7.4-7.5 变分公式、Hopf-Lax 公式与守恒律
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 18
---

# 7.4 通过变分公式求解哈密顿–雅可比方程

我们提出，问题$$\partial_tu+H(\partial_xu,x,t)=0，\qquad u(0,x)=g(x) \tag{7.5}$$的解由下式给出：$$u(t,x)=\inf\left\{ \int_0^tL(\dot w(s),w(s),s)\,ds+g(w(0)): w\text{满足利普希茨条件},\ w(t)=x\right\}， \tag{7.6}$$其中 $L(q,x,t)=H^*(p,x,t)$。下面讨论（7.6）在何种意义下给出（7.5）的解。

## 7.4.1 Hopf–Lax 公式

本节假设$$H(p,x,t)=H(p)，\qquad L(q,x,t)=L(q)，$$其中 $H,L$ 是具有超线性增长的凸函数，并且互为勒让德变换。

**引理 7.4（Hopf–Lax 公式）**：如果 $g$ 至多具有线性增长，则（7.6）中的 $u$ 为$$u(t,x)=\min_{y}\left\{ tL\left(\frac{x-y}{t}\right)+g(y)\right\}。 \tag{7.7}$$

**证明**：考虑直线$$w_0(s)=y+\frac{s(x-y)}t，\qquad s\in[0,t]。$$则$$u(t,x)\leq\int_0^tL(\dot w_0(s))\,ds+g(w_0(0)) =tL\left(\frac{x-y}{t}\right)+g(y)。$$另一方面，由于 $L$ 是凸函数，对任意利普希茨函数 $w$，由 Jensen 不等式，$$L\left(\frac{x-y}{t}\right) =L\left(\frac1t\int_0^t\dot w(s)\,ds\right) \geq\frac1t\int_0^tL(\dot w(s))\,ds。$$因此$$\inf\left\{ \int_0^tL(\dot w(s))\,ds+g(w(0)): w\text{满足利普希茨条件},\ w(t)=x\right\} =\inf_y\left\{ tL\left(\frac{x-y}{t}\right)+g(y)\right\}。$$由于 $g$ 至多线性增长，而 $L$ 超线性增长，第二个下确界可以取得。证明完成。$\square$

**引理 7.5（动态规划）**：对 $s\in(0,t)$，$$u(t,x)=\inf_y\left\{ (t-s)L\left(\frac{x-y}{t-s}\right)+u(s,y)\right\}。$$

**证明**：对每个 $\varepsilon>0$，由引理 7.4，存在 $z$，使得$$u(s,y)\leq sL\left(\frac{y-z}{s}\right)+g(z) \leq u(s,y)+\varepsilon。$$于是$$
\begin{aligned}
u(t,x)
&\leq t\left(\frac{x-z}{t}\right)+g(z)\\
&\leq(t-s)L\left(\frac{x-y}{t-s}\right)
+sL\left(\frac{y-z}{s}\right)+g(z)\\
&\leq u(s,y)+(t-s)L\left(\frac{x-y}{t-s}\right)
+\varepsilon。
\end{aligned}
$$

（原文首行未写 $L$，此处保留原式。）

由于 $\varepsilon>0$ 任意，先对 $y$ 取下确界，得到$$u(t,x)\leq\inf_y\left\{ (t-s)L\left(\frac{x-y}{t-s}\right)+u(s,y)\right\}。$$反过来，令$$y=\frac stx+\frac{t-s}{t}z。$$则$$
\begin{aligned}
(t-s)L\left(\frac{x-y}{t-s}\right)+u(y,z)
&\leq(t-s)L\left(\frac{x-y}{t-s}\right)
+sL\left(\frac{x-z}{s}\right)+g(z)\\
&=tL\left(\frac{x-z}{t}\right)+g(z)\\
&\leq u(t,x)+\varepsilon。
\end{aligned}
$$

（原文这一步的分子写作 $x-z$，此处保留原式。）

（原文此处写作 $u(y,z)$，与上下文变量及下一行不相符，疑为原文笔误，照录。）

证明完成。$\square$

**引理 7.6**：假设 $g$ 是利普希茨函数，则 $u$ 关于 $t,x$ 都是利普希茨连续的，并且$$\lim_{t\to0}u(t,x)=g(x)。$$

**证明**：假设$$u(t,x)=tL\left(\frac{x-y}{t}\right)+g(y)。$$令 $x'=x+h$。则$$
\begin{aligned}
u(t,x')
&\leq tL\left(\frac{x'-(y+h)}t\right)+g(y+h)\\
&\leq u(t,x)+g(y+h)-g(y)\\
&\leq u(t,x)+\operatorname{Lip}(g)|x-x'|。
\end{aligned}
$$

交换 $x,x'$ 的角色，得到$$|u(t,x)-u(t,x')| \leq\operatorname{Lip}(g)|x-x'|。$$对于关于 $t$ 的利普希茨连续性，只需证明：如果（7.7）成立，则在 $x$ 的某个邻域内，一致地有$$|u(t,x)-g(x)|\leq Ct。$$于是由此以及引理 7.5，得到关于 $t$ 的利普希茨连续性。

一个方向上，$$u(t,x)\leq tL(0)+g(x)。$$另一个方向上，$$
\begin{aligned}
u(t,x)
&\geq g(x)+\min_y\left\{
-\operatorname{Lip}(g)|x-y|
+tL\left(\frac{x-y}{t}\right)\right\}\\
&\geq g(x)-t\max_z\{\operatorname{Lip}(g)|z|-L(z)\}\\
&\geq g(x)-t\max_{|w|\leq\operatorname{Lip}(g)}H(w)。
\end{aligned}
$$

结论成立。$\square$

下面的结果说明了为何可以把（7.7）称为（7.5）的解。

**定理 7.7**：如果 $u$ 在 $(t,x)$ 处可微，则在该点有$$\partial_tu+H(\nabla u)=0。$$

**证明**：对 $h>0$ 和 $q\in\mathbb{R}^d$，有$$
\begin{aligned}
u(t+h,x+hq)-u(t,x)
&=\min_y\left\{
hL\left(\frac{x+hq-y}{h}\right)+u(t,y)-u(t,x)\right\}\\
&\leq hL(q)。
\end{aligned}
$$

令 $h\downarrow0$，得到$$\partial_tu+q\cdot\nabla u\leq L(q)。$$因此$$\partial_tu+H(\nabla u) =\partial_tu+\max_q\{q\cdot\nabla u-L(q)\} \leq0。$$反过来，取 $z\in\mathbb{R}^d$ 使得$$u(t,x)=tL\left(\frac{x-z}{t}\right)+g(z)。$$令 $h>0$，$$s=t-h，\qquad y=\frac{t-h}{t}x+\frac ht z，$$于是 $(0,z),(s,y),(t,x)$ 三点共线。则$$
\begin{aligned}
u(t,x)-u(s,y)
&\geq tL\left(\frac{x-z}{t}\right)+g(z)
-sL\left(\frac{y-z}{s}\right)-g(z)\\
&=(t-s)L\left(\frac{x-y}{t-s}\right)。
\end{aligned}
$$

令 $h\downarrow0$，得到$$\partial_tu+q\cdot\nabla u-L(q)\geq0，\qquad q=\frac{x-z}{t}，$$因此$$\partial_tu+H(\nabla u) =\partial_tu+\max_q\{q\cdot\nabla u-L(q)\} \geq0。$$证明完成。$\square$

## 7.4.2 一般情形

本节考虑哈密顿–雅可比方程$$\partial_tu+H(\nabla u)=F(t,x)，\qquad u(0,x)=g(x)。 \tag{7.8}$$我们将证明$$u(t,x)=\inf\left\{ g(w(0))+\int_0^t\left[L(\dot w(s)) +F(s,w(s))\right]\,ds: w\text{满足利普希茨条件},\ w(t)=x\right\} \tag{7.9}$$（原 PDF 此处公式上叠有“[roam:Strong convergence of an explicit numerical method…]”字样，疑为与讲义正文无关的叠印，未将其并入公式。）

满足（7.9）。（原文此处写作“满足（7.9）”，指向刚给出的公式；按上下文应是指满足方程（7.8）。）当 $F\equiv0$ 时，（7.9）退化为（7.7）。

先从动态规划原理开始。

**引理 7.8**：设 $s\in(0,t)$，则$$u(t,x)=\inf\left\{ u(s,w(0))+\int_s^t\left[L(\dot w(r)) +F(r,w(r))\right]\,dr: w\text{满足利普希茨条件},\ w(t)=x\right\}。$$

**证明**：令$$A_{z,y}^{s,t} =\inf\left\{\int_s^t\left[L(\dot w(r)) +F(r,w(r))\right]\,dr: w\text{满足利普希茨条件},\ w(t)=y,\ w(s)=z\right\}。$$则 $A$ 是次可加的，即$$A_{x_1,x_2}^{t_1,t_2}+A_{x_2,x_3}^{t_2,t_3} \geq A_{x_1,x_3}^{t_1,t_3} =\inf_{x_2}\left\{ A_{x_1,x_2}^{t_1,t_2}+A_{x_2,x_3}^{t_2,t_3}\right\}， \qquad\forall t_1<t_2<t_3。$$此外，$$u(t,x)=\inf\{g(y)+A_{y,x}^{0,t}:y\in\mathbb{R}^d\}。 \tag{7.10}$$对每个 $y,z$，有$$u(t,x)\leq g(y)+A_{y,x}^{0,t} \leq g(y)+A_{y,z}^{0,s}+A_{z,x}^{s,t}。$$对 $y$ 取下确界，并使用（7.10），得到$$u(t,x)\leq\inf_z\{u(s,z)+A_{z,x}^{s,t}\}。$$反过来，对每个 $\varepsilon>0$，存在 $y^*$，使得$$g(y^*)+A_{y^*,x}^{0,t}\leq u(t,x)+\varepsilon，$$并存在 $z^*$，使得$$A_{y^*,x}^{0,t}+\varepsilon \geq A_{y^*,z^*}^{0,s}+A_{z^*,x}^{s,t}。$$因此$$
\begin{aligned}
u(t,x)
&\geq A_{y^*,x}^{0,t}+g(y^*)-\varepsilon\\
&\geq A_{y^*,z^*}^{0,s}+A_{z^*,x}^{s,t}
+g(y^*)-2\varepsilon\\
&\geq u(s,z^*)+A_{z^*,x}^{s,t}-2\varepsilon。
\end{aligned}
$$

由于 $\varepsilon>0$ 任意，证明完成。$\square$

**引理 7.9**：如果 $g$ 和 $F(t,\cdot)$ 是利普希茨函数，且 $F$ 有界，则（7.10）给出的 $u$ 关于 $t,x$ 都是利普希茨连续的。

**证明**：假设$$|g(x)-g(\widehat x)|，\qquad |F(t,x)-F(t,\widehat x)| \leq K|x-\widehat x|。$$对于关于 $x$ 的利普希茨连续性，只需证明 $A_{y,x}^{0,t}$ 关于 $y,x$ 满足利普希茨条件。对每个 $\varepsilon>0$，存在利普希茨函数 $w$，使得$$\left|\int_0^t\left[L(\dot w(s))+F(s,w(s))\right]\,ds -A_{y,x}^{0,t}\right|\leq\varepsilon。$$当 $\widehat x\neq x$ 时，定义$$\widehat w(s)=w(s)+\widehat x-x。$$于是$$\widehat w'(s)=w'(s)，\qquad \widehat w(t)=\widehat x，\qquad \widehat w(0)=\widehat y:=y+\widehat x-x。$$因此$$
\begin{aligned}
u(t,\widehat x)
&\leq A_{\widehat y,\widehat x}^{0,t}+g(\widehat y)\\
&\leq\int_0^t\left[L(\widehat w'(s))
+F(s,\widehat w(s))\right]\,ds+g(\widehat y)\\
&\leq\varepsilon+K|x-\widehat x|
+A_{y,x}^{0,t}+g(y)\\
&\quad+\left|\int_0^t\left[F(s,\widehat w(s))-F(s,w(s))\right]\,ds\right|\\
&\leq\varepsilon+(K+Kt)|x-\widehat x|
+A_{y,x}^{0,t}+g(y)。
\end{aligned}
$$

先对 $y$ 取下确界，再令 $\varepsilon\downarrow0$，得到$$u(t,\widehat x)\leq K(t+1)|x-\widehat x|+u(t,x)。$$交换 $x,\widehat x$ 的角色，得到 $u$ 关于 $x$ 的利普希茨连续性。

当 $t>s$ 时，$$u(t,x)-u(s,x) \leq A_{x,x}^{s,t} \leq(t-s)\|F\|_{L^\infty}+(t-s)L(0)，$$并且$$
\begin{aligned}
u(t,x)-u(s,x)
&\geq-K|x-y|+(t-s)L\left(\frac{x-y}{t-s}\right)\\
&\geq-(t-s)\sup_z\{K|z|-L(z)\}\\
&\geq-(t-s)\max_{|w|\leq K}H(w)。
\end{aligned}
$$

证明完成。$\square$

**定理 7.10**：如果 $u(t,x)$ 在 $(t,x)$ 处可微，则它在该点满足（7.8）。

**证明**：对 $h>0$、$q\in\mathbb{R}^d$，有$$u(t+h,x+hq)-u(t,x) \leq A_{x,x+hq}^{t,t+h} \leq hL(q)+hF(t,x)+o(1)。$$令 $h\to0^+$，并利用 $u$ 在 $(t,x)$ 处的可微性，得到$$\partial_tu+\nabla u\cdot q \leq L(q)+F(t,x)。$$由于这对所有 $q\in\mathbb{R}^d$ 都成立，$$\partial_tu(t,x)+H(\nabla u(t,x)) \leq F(t,x)。$$反过来，令 $s=t-h$，其中 $h>0$，并假设引理 7.8 中的下确界可以取得（这可由 $F$ 有界且 $L$ 超线性增长证明）。取 $y\in\mathbb{R}^d$ 使得$$u(t,x)=u(s,y)+A_{y,x}^{s,t}。$$写成 $x-y=qh$，则$$u(t,x)-u(s,y) =A_{y,x}^{s,t} \geq hL(q)+hF(t,x)+o(1)，$$因为对任意利普希茨函数 $w$，由 $L$ 的凸性有$$\int_s^tL(\dot w(r))\,dr \geq(t-s)L\left(\frac{w(t)-w(s)}{t-s}\right)。$$利用 $(t,x)$ 处的可微性，$$
\begin{aligned}
u(t,x)-u(s,y)
&=u(t,x)-u(t-h,x-qh)\\
&=h\partial_tu+\nabla u\cdot qh+o(h)\\
&\geq hL(q)+hF(t,x)+o(1)。
\end{aligned}
$$

两边除以 $h$，得到$$\partial_tu(t,x)+\nabla u(t,x)\cdot q_h \geq L(q_h)+F(t,x)+o(1)，\qquad\forall h>0，$$其中 $q$ 随 $h$ 变化，因为 $y$ 随 $h$ 变化。因此$$H(\nabla u(t,x)) =\sup_q\{\nabla u(t,x)\cdot q-L(q)\} \geq F(t,x)-\partial_tu(t,x)。$$证明完成。$\square$

## 7.4.3 半凹性

如果存在常数 $C$，使得$$f(x+z)+f(x-z)-2f(x)\leq C|z|^2，$$则称函数 $f$ 是半凹的。如果 $f\in C^2$，这个条件等价于 $f''$ 在上方有界。

变分解将是半凹的。

**定理 7.11**：如果对某个 $\theta>0$，$$\sum_{i,j}\partial_{p_ip_j}H\,\xi_i\xi_j \geq\theta|\xi|^2，\qquad\forall\xi\in\mathbb{R}^d， \tag{7.11}$$且 $F$ 的二阶导数有界，则存在 $C>0$，使得$$u(t,x+z)+u(t,x-z)-2u(t,x) \leq\frac Ct|z|^2，\qquad z\in\mathbb{R}^d。$$需要如下引理来定量描述 $H,L$ 的凸性。原文称该引理的证明从略，但紧接着仍给出了证明。

**引理 7.12**：假设（7.11），则$$
\begin{aligned}
H\left(\frac{p_1+p_2}{2}\right)
&\leq\frac12H(p_1)+\frac12H(p_2)
-\frac{\theta}{8}|p_1-p_2|^2，\\
\frac12L(q_1)+\frac12L(q_2)
&\leq L\left(\frac{q_1+q_2}{2}\right)
+\frac1{8\theta}|q_1-q_2|^2。
\end{aligned}
$$

**证明**：取 $z\in\mathbb{R}^d$。对任意满足 $w(0)=y,w(t)=x$ 的利普希茨函数 $w$，定义$$w_\pm(s)=w(s)\pm\frac stz，$$这会把端点 $w(t)$ 分别移动到 $x\pm z$。由于$$\dot w_\pm(s)=\dot w(s)\pm\frac zt，$$由引理 7.12，$$
\begin{aligned}
\int_0^tL(\dot w_-(s))\,ds
+\int_0^tL(\dot w_+(s))\,ds
-2\int_0^tL(\dot w(s))\,ds
&\leq\int_0^t\frac1{8\theta}\frac{|z|^2}{t^2}\,ds\\
&=\frac1{8\theta t}|z|^2。
\end{aligned}
$$

此外，$$
\begin{aligned}
&\int_0^tF(s,w_-(s))\,ds
+\int_0^tF(s,w_+(s))\,ds
-2\int_0^tF(s,w(s))\,ds\\
&\qquad\leq\int_0^t\frac{s^2|z|^2}{t^2}\|F\|_{C^2}\,ds
=\frac{\|F\|_{C^2}}3t|z|^2。
\end{aligned}
$$

因此，对所有利普希茨函数 $w$，$$u(t,x+z)+u(t,x-z) \leq2\left[\int_0^t\left(L(\dot w(s)) +F(s,w(s))\right)\,ds+g(w(0))\right] +\frac Ct|z|^2。$$对 $w$ 取下确界，便得到所需结果。$\square$

如果施加凹性条件，那么任何几乎处处满足（7.9）的解 $u$ 都是唯一的。参见 [1, 3.3.3.b，第 7 定理]。

# 7.5 守恒律与 Rankine–Hugoniot 条件

由特征线法可知，问题$$\partial_tu+[H(u)]_x=0，\qquad u(0,x)=g(x) \tag{7.12}$$的解可能不是光滑的。（7.12）是（7.5）在 $H(p,x,t)=H(p)$ 时关于 $x$ 的导数。形如（7.12）的方程称为守恒律（conservation law）。

希望为（7.12）定义弱解概念。令 $v\in C_0^\infty(\mathbb{R}^2)$。假设 $u$ 光滑，由分部积分，$$
\begin{aligned}
0
&=\int_0^\infty\int_{\mathbb{R}}
\left(u_t+[H(u)]_x\right)v\,dx\,dt\\
&=-\int_0^\infty\int_{\mathbb{R}}uv_t\,dx\,dt
-\int_{\mathbb{R}}g(x)v(0,x)\,dx\\
&\quad-\int_0^\infty\int_{\mathbb{R}}H(u)v_x\,dx\,dt。
\end{aligned}
$$

如果对所有 $v\in C_0^\infty(\mathbb{R}^2)$ 都有$$\int_0^\infty\int_{\mathbb{R}} \left(uv_t+H(u)v_x\right)\,dx\,dt +\int_{\mathbb{R}}g(x)v(0,x)\,dx=0， \tag{7.13}$$则称 $u$ 是（7.12）的弱解。

令 $u$ 是弱解，并假设 $u$ 在 $V_\ell\cap V_r$ 中属于 $C^1$，但在曲线$$C=V_\ell\cap V_r=\{(t,x):x=s(t)\}$$上不连续。（原文此处先写 $V_\ell\cap V_r$，下句又写 $V_\ell\cup V_r$，照录其记号变化。）

由于 $u$ 在 $V_\ell\cup V_r$ 中属于 $C^1$，它在该区域中满足（7.12）。我们希望得到曲线 $\gamma$ 上 $u$ 的跳跃所满足的条件。

令 $v\in C_c^\infty(\mathbb{R}^2)$。不妨设 $v$ 在 $V_\ell\cup V_r$ 外以及 $t=0$ 附近都为零。分部积分给出$$
\begin{aligned}
\iint_{V_\ell}\left(uv_t+H(u)v_t\right)\,dt\,dx
&=-\iint_{V_\ell}\left(u_t+[H(u)]_x\right)v\,dt\,dx\\
&\quad+\int_C\nu_\ell\cdot
\left(uv,H(u)v\right)\\
&=\int_C\nu_\ell\cdot
\left(u_\ell v,H(u_\ell)v\right)\,dS。
\end{aligned}
$$

同理，$$\iint_{V_r}\left(uv_t+H(u)v_t\right)\,dt\,dx =\int_C\nu_r\cdot \left(u_rv,H(u_r)v\right)\,dS。$$（原文左右两区域上的积分都写作 $H(u)v_t$，与前文的空间分部积分形式不一致，此处保留原式。）

在 $C$ 上，$\nu_r=-\nu_\ell$，所以$$\left(u_r-u_\ell,\ H(u_r)-H(u_\ell)\right)\cdot\nu_\ell=0， \qquad\text{于 }C。$$于是得到 Rankine–Hugoniot 条件（Rankine–Hugoniot condition）：$$[[H(u)]]=\dot s[[u]]， \tag{7.14}$$其中 $[[f]]$ 表示 $f$ 的跳跃。

对于 Burgers 方程，$H(u)=u^2/2$，于是（7.14）变为$$\frac{u_\ell+u_r}{2}=\dot s。$$

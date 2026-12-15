---
title: Honor PDE 课程讲义 - 3.3.6–3.4 非齐次边界条件与最大值原理
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 7
---

# 3.3.6 非齐次边界条件

考虑区间 $(0,\ell)$ 上边界条件依赖于时间、因而是非齐次的热方程：$$
\begin{cases}
(\partial_t-\Delta)u=f,&t>0,\ x\in(0,\ell),\\
u(t,0)=g_1(t),&t>0,\\
u(t,\ell)=g_2(t),&t>0,\\
u(0,x)=\varphi(x),&x\in(0,\ell)。
\end{cases}\tag{3.22}
$$

令$$\widetilde u(t,x)=u(t,x)-\frac{x}{\ell}g_2(t)+\frac{\ell-x}{\ell}g_1(t) :=u(t,x)-h(t,x)。$$（原文此处的 $+\frac{\ell-x}{\ell}g_1(t)$ 与 $:=u-h$ 及后续公式不一致；若要使边界条件齐次，此处按后续公式应为减号。这里照录原文。）

则 $\widetilde u$ 满足 (3.22) 形式的方程，其中$$
\begin{aligned}
\widetilde f(t,x)=f(t,x)-\left[\frac{x}{\ell}g_2'(t)+\frac{\ell-x}{\ell}g_1'(t)\right]
&=f(t,x)-\partial_th(t,x)，\\
\widetilde\varphi(x)=\varphi(x)-\left[\frac{x}{\ell}g_2(0)+\frac{\ell-x}{\ell}g_1(0)\right]
&=\varphi(x)-h(0,x)。
\end{aligned}
$$

为简单起见，假设 $f=\varphi=0$。于是$$
\begin{aligned}
u(t,x)
&=h(t,x)-\int_0^\ell G(t;x,y)h(0,y)\,dy
-\int_0^t\int_0^\ell G(t,x;s,y)\partial_sh(s,y)\,dy\,ds\\
&=\int_0^t\int_0^\ell\partial_sG(t,x;s,y)h(s,y)\,ds\,dy\\
&=\int_0^t\int_0^\ell-\partial_{yy}G(t,x;s,y)h(s,y)\,ds\,dy\\
&=\int_0^t\left[-\partial_yG(t,x;s,y)h(s,y)\big|_0^\ell
+G(t,x;s,y)\partial_sh(s,y)\big|_0^\ell
-\int_0^\ell G(t,x;s,y)\partial_{ss}h(s,y)\,dy\right]ds\\
&=\int_0^t\left[\partial_yG(t,x;s,0)g_1(s)
-\partial_yG(t,x;s,\ell)g_2(s)\right]ds。
\end{aligned}
$$

（原文在这一步对 $y$ 分部积分，却写作 $\partial_sh$ 和 $\partial_{ss}h$；按变量应为 $\partial_yh$ 和 $\partial_{yy}h$。以下仍照录原文。）

这里，第二行使用了$$\lim_{s\uparrow t}\int_0^\ell G(t,x;s,y)h(s,y)\,dy =\int_0^\ell\delta(x-y)h(t,y)\,dy=h(t,x)，$$第四行使用了 $G(t,x;s,y)=0$（当 $x=0,\ell$）以及 $\partial_{ss}h(s,y)=0$。

我们指出，最终的解同样是边界数据 $g_1,g_2$ 的一个线性泛函。

# 3.4 最大值原理

关于热方程的最大值原理，读者可以参见 [6, 第 3.3.1 页] 或 [1, 第 2.3.3.a 节]。

## 3.4.1 有界域

对域 $\Omega$ 和 $T>0$，定义**抛物内部**（parabolic interior）$$\Omega_T=(0,T]\times\Omega$$以及**抛物边界**（parabolic boundary）$$\partial_p\Omega_T=\bigl(\{0\}\times\Omega\bigr)\cup\bigl([0,T]\times\partial\Omega\bigr) =\overline{\Omega_T}\setminus\Omega_T。$$

**定理 3.15（弱最大值原理）**：设 $u\in C^{1,2}(\Omega_T)\cap C(\overline{\Omega_T})$。如果$$\partial_tu(t,x)-\Delta u(t,x)\leq0，\qquad x\in\Omega_T，$$（原文此处写作 $x\in\Omega_T$，照录。）

则$$\max_{\overline{\Omega_T}}u=\max_{\partial_p\Omega_T}u，$$也就是说，$\overline{\Omega_T}$ 上的最大值在抛物边界上取得。

最大值原理最常见的应用是证明热方程解的唯一性。

**定理 3.16**：偏微分方程$$
\begin{cases}
\partial_tu=\Delta u,&\Omega_T,\\
u|_{\partial\Omega}=g(t),&\partial\Omega,\\
u|_{t=0}=\varphi
\end{cases}
$$

至多存在一个属于 $C^{1,2}(\Omega_T)\cap C(\overline{\Omega_T})$ 的解。

**证明**：令 $u_1,u_2$ 是两个解。则 $v=u_1-u_2\in C^{1,2}(\Omega_T)\cap C(\overline{\Omega_T})$ 满足$$
\begin{cases}
\partial_tv=\Delta v,&\Omega_T,\\
v=0,&\partial_p\Omega_T。
\end{cases}
$$

由弱最大值原理，$$
\begin{cases}
\displaystyle\max_{\overline{\Omega_T}}v\leq\max_{\partial_p\Omega_T}v=0,\\[4pt]
\displaystyle\max_{\overline{\Omega_T}}(-v)\leq\max_{\partial_p\Omega_T}(-v)=0,
\end{cases}
\qquad\Longrightarrow\qquad v\equiv0\text{ 于 }\overline{\Omega_T}。
$$

$\square$

现在证明弱最大值原理。

**证明**：首先假设严格不等式$$\partial_tu-\Delta u<0，\qquad x\in\Omega_T。\tag{3.23}$$（原文此处写作 $x\in\Omega_T$，照录。）

反设 $u$ 在 $(t^*,x^*)\in\Omega_T$ 处取得最大值。由于对所有 $t<t^*$ 有 $u(t^*,x^*)\geq u(t,x^*)$，可得 $\partial_tu(t^*,x^*)\geq0$。又因为对所有 $x$ 有 $u(t^*,x^*)\geq u(t^*,x)$，所以 $u(t^*,\cdot)$ 在 $x=x^*$ 处的 Hessian 矩阵是负的，从而$$\Delta u(t^*,x^*)\leq0。$$这两个不等式的组合与 (3.23) 矛盾。

如果不等式不是严格的，则对每个 $\varepsilon>0$，令 $u_\varepsilon(t,x)=u(t,x)-\varepsilon t$。于是$$\partial_tu_\varepsilon-\Delta u_\varepsilon =\partial_tu-\Delta u-\varepsilon<0，\qquad x\in\Omega_T，$$因此对 $u_\varepsilon$ 应用严格情形的结论，得到$$\max_{\overline{\Omega_T}}u_\varepsilon\leq\max_{\partial_p\Omega_T}u_\varepsilon。$$由于 $u_\varepsilon\to u$ 在 $\varepsilon\to0+$ 时一致收敛，取极限即得所需结论。 $\square$

## 3.4.2 无界域

可以利用最大值原理得到无界域上热方程解的唯一性。

**定理 3.17**：如果 $u\in C^{1,2}((0,\infty)\times\mathbb R^d)\cap C([0,\infty)\times\mathbb R^d)$ 满足 $\partial_tu=\Delta u$、$u(0,x)=0$，并且对某个 $A>0$ 有$$|u(t,x)|\leq Ce^{Ax^2}，$$则 $u=0$。

（原文定理陈述中写作 $x^2$，未写范数符号；证明中改用 $|x|^2$，照录。）

**证明**：令 $\Omega_{L,T}=(0,T]\times B_L(0)$，其中 $T<1/(4A)$。取 $\varepsilon>0$，使得 $T+\varepsilon<1/(4A)$。考虑$$v(t,x)=u(t,x)-\frac{\mu}{(T+\varepsilon-t)^{d/2}} e^{\frac{|x|^2}{4(T+\varepsilon-t)}}，\qquad t\in[0,T]。$$则 $\partial_tv-\Delta v=0$。在 $\overline{\Omega_{L,T}}$ 上可以应用弱最大值原理，因此$$\max_{\overline{\Omega_{L,T}}}v=\max_{\partial_p\Omega_{L,T}}v。$$注意两点。第一，$v(0,x)\leq u(0,x)=0$。第二，对任意 $\mu>0$，当 $|x|=L$ 时，$$
\begin{aligned}
v(t,x)
&\leq Ce^{AL^2}-\frac{\mu}{(T+\varepsilon-t)^{d/2}}
e^{\frac{L^2}{4(T+\varepsilon-t)}}\\
&\leq Ce^{AL^2}-\frac{\mu}{(T+\varepsilon)^{d/2}}
e^{\frac{L^2}{4(T+\varepsilon)}}\\
&\leq0，
\end{aligned}
$$

只要 $L$ 足够大，因为 $\frac1{4(T+\varepsilon)}>A$。因此 $v\leq0$ 于 $\Gamma_{L,T}$。这意味着$$u(t,x)\leq\frac{\mu}{(T+\varepsilon-t)^{d/2}} e^{\frac{|x|^2}{4(T+\varepsilon-t)}}，\qquad \forall t\in[0,T],\ \forall x。$$由于 $\mu>0$ 任意，得到当 $t\in[0,T]$ 时 $u(t,x)\leq0$。类似地，有 $-u(t,x)\leq0$。因此当 $t\in[0,T]$ 时 $u(t,x)=0$。

最后，在区间 $[T,2T]$、$[2T,3T]$ 等上重复这一论证，得到对所有 $t\geq0$ 都有 $u(t,x)=0$。 $\square$

**注 3.2**：当增长条件不满足时，可以构造一个称为 Tychonoff 解的反例；见 [4, 第 7.1 节]。

## 3.4.3 比较原理与最大范数下的稳定性

**狄利克雷边界条件、有界域**：作为弱最大值原理的推论，有以下结果。

**定理 3.18（比较原理）**：如果 $u,v\in C^{1,2}(\Omega_T)\cap C(\overline{\Omega_T})$ 满足$$
\begin{cases}
(\partial_t-\Delta)u\geq(\partial_t-\Delta)v,&\Omega_T,\\
u\geq v,&\partial_p\Omega_T，
\end{cases}
$$

则在 $\overline{\Omega_T}$ 中 $u\geq v$。

由此可以推出 $L^\infty$ 范数下的稳定性结果。

**定理 3.19**：设 $u_i\in C^{1,2}(\Omega_T)\cap C(\overline{\Omega_T})$（$i=1,2$）是$$
\begin{cases}
\partial_tu_i=\Delta u_i+f_i,&\Omega_T,\\
u_i|_{\partial\Omega}=g_i,\\
u_i|_{t=0}=\varphi_i
\end{cases}
$$

的经典解，其中 $f_i,g_i,\varphi_i$ 在各自的定义域上连续。则$$\max_{\overline{\Omega_T}}|u_1-u_2| \leq T\|f_1-f_2\|_{L^\infty} +\|g_1-g_2\|_{L^\infty} +\|\varphi_1-\varphi_2\|_{L^\infty}。$$可以把这一结果理解为从数据到解的映射$$(f,g,\varphi)\longmapsto u$$在配备最大范数的连续函数空间中是连续的（稳定的）。

**证明**：令$$v(t,x)=u_1(t,x)-u_2(t,x)，\qquad w(t,x)=t\|f_1-f_2\|_{L^\infty} +\|g_1-g_2\|_{L^\infty} +\|\varphi_1-\varphi_2\|_{L^\infty}。$$可以验证$$
\begin{cases}
\partial_tw-\Delta w\geq\partial_tv-\Delta v,&\Omega_T,\\
w\geq v,&\partial_p\Omega_T。
\end{cases}
$$

因此由比较原理，$w\geq u$ 于 $\overline{\Omega_T}$（原文如此；结合前文定义的 $v=u_1-u_2$，此处右端疑为 $v$），并且$$\max_{\overline{\Omega_T}}|u_1-u_2| \leq\|w\|_{L^\infty} =T\|f_1-f_2\|_{L^\infty} +\|g_1-g_2\|_{L^\infty} +\|\varphi_1-\varphi_2\|_{L^\infty}。$$ $\square$

**混合边界条件、有界域**：也可以对更一般的混合边界条件表述类似结果。为简单起见，假设 $\Omega=(0,\ell)$，但该结果对一般有界域同样成立。首先需要一个版本的比较原理。

**命题 3.20**：设 $u\in C^{1,2}(\Omega_T)\cap C^{0,1}(\overline{\Omega_T})$ 满足$$Lu=\partial_tu-\Delta u\geq0,\qquad\Omega_T，$$以及$$
\begin{cases}
u(t,x)\geq0,&\Omega,\\
\dfrac{\partial u}{\partial n}+\beta u|_{\partial U}\geq0,&t\in[0,T],
\end{cases}
$$

（原文此处的边界记号为 $\partial U$，此处照录。）

其中 $\beta:\partial\Omega\to[0,\infty)$。则 $u\geq0$ 于 $\overline{\Omega_T}$。

**证明**：首先假设边界上是不等式$$\frac{\partial u}{\partial n}+\beta u>0，\qquad x\in\partial\Omega。$$由弱最大值原理，$\min_{\overline{\Omega_T}}u$ 在 $\partial_p\Omega_T$ 上取得。令 $(t^*,x^*)$ 为最小值点。我们断言 $u(t^*,x^*)\geq0$。事实上，如果 $(t^*,x^*)\in\{t=0\}\times\Omega$，则由初始条件 $u(0,x^*)\geq0$；如果 $(t^*,x^*)\in[0,T]\times\partial\Omega$，则在 $\partial\Omega$ 上有 $\partial_nu\leq0$。由于 $\beta\geq0$，得到 $u(t^*,x^*)\geq0$。断言得证。

现在假设边界上的不等式不是严格的。令$$w(t,x)=2t+(x-\ell/2)^2。$$则$$Lw\geq0，\qquad w|_{t=0}\geq0，\qquad \left.\frac{\partial w}{\partial n}+\beta w\right|_{\partial\Omega}\geq c，\tag{3.24}$$其中 $c>0$ 是常数。此外，直接计算可得$$\max_{\overline{\Omega_T}}|w|\leq C_1(T+1)。$$考虑$$u_\varepsilon(t,x)=u(t,x)+\varepsilon w(t,x)，$$则 $u_\varepsilon$ 在边界上满足严格不等式。因此$$\min_{\overline{\Omega_T}}u_\varepsilon\geq0 \quad\Longrightarrow\quad \min_{\overline{\Omega_T}}u\geq-\varepsilon\max_{\overline{\Omega_T}}\bigl(2t+(x-\ell/2)^2\bigr)。$$令 $\varepsilon\to0+$，得到 $\min_{\overline{\Omega_T}}u\geq0$。 $\square$

**注 3.3**：在上述证明中，对域的假设只用于构造满足 (3.24) 的函数 $w$。对于一般有界域，这样的函数仍然存在；不过它的存在性依赖于椭圆方程理论。此外，如果 $\beta>0$，则不需要 $w$。

对于混合边界条件，也可以表述 $L^\infty$-稳定性。

**定理 3.21**：设 $u\in C^{1,2}(\overline{\Omega_T})\cap C^{1,0}(\overline{\Omega_T})$ 是$$
\begin{cases}
Lu=\partial_tu-\Delta u=f(t,x),&(t,x)\in\Omega_T,\\
u(0,x)=\varphi(x),&x\in\Omega,\\
\dfrac{\partial u}{\partial n}+\beta u|_{\partial\Omega}=g(t,x),&(t,x)\in\partial_p\Omega_T
\end{cases}
$$

的经典解。则对某个只依赖于 $\Omega$ 的常数 $C=C(\Omega)$，有$$\max_{\overline{\Omega_T}} \leq C(T+1)\left( \|f\|_{L^\infty(\Omega_T)} +\|\varphi\|_{L^\infty(\Omega)} +\|g\|_{L^\infty(\partial_p\Omega_T)} \right)。$$（原文此处最大值符号后未标明被取最大值的函数，照录。）

**证明**：令 $w$ 满足 (3.24)，并使得$$\max_{\overline{\Omega_T}}|w|\leq C_1(T+1)。$$考虑$$v(t,x)=Ft+\Phi+\frac Gc\,w\pm u(t,x)，$$其中 $c$ 是 (3.24) 中的常数，并令$$F=\|f\|_{L^\infty},\qquad \Phi=\|\varphi\|_{L^\infty},\qquad G=\|g\|_{L^\infty}。$$则$$
\begin{cases}
Lv=F\pm Lu+GLw\geq0,&(t,x)\in\Omega_T,\\
v(0,x)\geq\Phi\pm\varphi(t,x)\geq0,&x\in\Omega,\\
\dfrac{\partial v}{\partial n}+\beta v\geq G+g\geq0,&x\in\partial\Omega。
\end{cases}
$$

（原文初值估计中写作 $\varphi(t,x)$，与初值条件中的 $\varphi(x)$ 不一致，照录。）

（原文下一行写作 $GLw$，与 $v$ 的定义中 $w$ 前的系数 $G/c$ 不一致，照录。）

由命题 3.20，$v(t,x)\geq0$ 于 $\Omega_T$。于是$$\max_{\overline{\Omega_T}}|u(t,x)| \leq FT+\Phi+\frac{\|w\|_{L^\infty}}cG。$$所需结论随即得到。 $\square$

## 3.4.4 一般抛物算子的弱最大值原理

对于一般抛物算子 $\partial_t-L$，弱最大值原理同样成立，其中$$Lf=\sum_{i,j}a_{ij}(x)\partial_{ij}f(x)+\sum_i b_i(x)\partial_i u。$$（原文此处第二项写作 $\partial_i u$，与左端的 $Lf$ 记号不一致，照录。）

**定理 3.22**：设 $\Omega$ 是有界域。假设对每个 $x\in\Omega$，矩阵 $A(x)=(a_{ij}(x))$ 都是半正定的。如果 $u\in C^{1,2}(\Omega_T)\cap C(\overline{\Omega_T})$ 在 $\Omega_T$ 中满足 $\partial_tu-Lu\leq0$，则$$\max_{\overline{\Omega_T}}u=\max_{\partial_p\Omega_T}u。$$下面的线性代数引理很有用。

**引理 3.23**：如果两个对称的 $d\times d$ 矩阵 $(a_{ij})$ 与 $(b_{ij})$ 都是半正定的，那么它们的 Hadamard 乘积（Hadamard product）$(c_{ij})=(a_{ij}b_{ij})$ 也是半正定的。

**证明**：首先假设 $\partial_tu-Lu<0$ 于 $\Omega_T$。反设 $u$ 在 $\overline{\Omega_T}$ 上的最大值点 $(t^*,x^*)$ 位于 $\Omega_T$ 内。于是$$\partial_tu(t^*,x^*)>0，$$并且$$\nabla u(t^*,x^*)=0 \quad\Longrightarrow\quad \sum_i b_i(x^*)\partial_i u(t^*,x^*)=0。$$此外，矩阵$$H=(\operatorname{Hess}u(t^*,x^*))=(\partial_{ij}u(t^*,x^*))$$是负半定的。由于 $(a_{ij}(x^*))$ 是半正定的，由引理 3.23，它们的 Hadamard 乘积$$M=(a_{ij}(x^*)\partial_{ij}u(t^*,x^*))$$是负半定的，从而$$\sum_{i,j}a_{ij}(x^*)\partial_{ij}u(t^*,x^*) =\mathbf 1^TM\mathbf 1\leq0，$$其中 $\mathbf 1=(1,1,\ldots,1)^T$。这说明在 $(t^*,x^*)$ 处有 $\partial_tu-Lu\geq0$，与假设矛盾。

对于非严格不等式，可以考虑 $u_\varepsilon(t,x)=u(t,x)-\varepsilon t$，再令 $\varepsilon\to0+$。 $\square$

关于更一般抛物算子的弱最大值原理，可以参见 [1, 第 7.1.4.a 节]。

最后简单谈几句强最大值原理，其表述如下。

**定理 3.24**：设 $u$ 是热方程的经典解。如果 $\Omega$ 连通，并且存在 $(t_0,x_0)\in\Omega_T$ 使得$$u(t_0,x_0)=\max_{\overline{\Omega_T}}u，$$则 $u$ 在 $\overline{\Omega_{t_0}}$ 上为常数。

证明这一点需要一个更有力的工具：热方程解的平均值性质。这个性质也可用来证明 $u\in C^\infty(\Omega_T)$；我们已经对全空间上的解推导过这一点，但对一般域尚未推导。这里略去证明；对调和函数——即满足 $\Delta u=0$ 的函数——存在平行的发展。

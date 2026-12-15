---
title: Honor PDE 课程讲义 - 4.3-4.5 调和函数与稳定性
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 10
---

# 4.3 调和函数

如果 $u\in C^2(\Omega)$ 且 $\Delta u=0$ 于 $\Omega$，则称 $u$ 是调和函数。

本节介绍调和函数的一些性质，遵循 [1，第 2.2.3 页]。

## 4.3.1 平均值性质

**定理 4.6（平均值性质）**：若 $u\in C^2(\Omega)$ 是调和函数，则对所有满足 $B_r(x)\subset\Omega$ 的球，有$$u(x)=\dashint_{\partial B_r(x)}u\,dS =\dashint_{B_r(x)}u\,dx。 \tag{4.10}$$这里，对任意区域 $D$，记 $\dashint_D:=\frac{1}{|D|}\int_D$。

反过来，如果 $u\in C^2(\Omega)$ 满足平均值性质，则 $u$ 是调和函数。

**证明**：固定 $x$，令$$\phi(r)=\dashint_{\partial B_r(x)}u =\dashint_{\partial B_1(0)}u(x+ry)\,dS(y)。$$对 $r$ 求导，得到$$
\begin{aligned}
\phi'(r)
&=\dashint_{\partial B_1(0)}\nabla u(x+ry)\cdot y\,dS(y)\\
&=\dashint_{\partial B_r(x)}\frac{\partial u}{\partial n}\,dS\\
&=\frac{1}{|\partial B_1(0)|}\int_{B_1(0)}\Delta u(x+ry)\,dy=0。
\end{aligned}
$$

所以 $\phi(r)$ 是常数，且$$\lim_{r\to0+}\phi(r)=\dashint_{\partial B_r(x)}u\,dS=u(x)，$$这是由 $u$ 在 $x$ 处连续得到的。对（4.10）中的第二个等号，由余面积公式有$$
\begin{aligned}
\dashint_{B_r(x)}u\,dy
&=\frac{1}{|B_r(x)|}\int_0^r\int_{\partial B_{r'}(x)}u\,dS\,dr'\\
&=\frac{1}{|B_r(x)|}\int_0^r u(x)|\partial B_{r'}(x)|\,dr'\\
&=u(x)。
\end{aligned}
$$

反过来，若 $\Delta u(x)\neq0$，不妨设 $\Delta u(y)>0$ 于 $B_\delta(x)$。则前面的计算表明 $\phi'(r)>0$，这与（4.10）蕴含 $\phi$ 为常数矛盾。$\square$

在定理 4.6 的逆命题中，可以去掉 $u\in C^2(\Omega)$ 的假设。

**命题 4.7**：若 $u\in C(\Omega)$ 满足（4.10），则 $u\in C^\infty(\Omega)$ 且是调和函数。特别地，调和函数属于 $C^\infty$。

**证明**：取径向对称、非负的 $\eta\in C^\infty(\mathbb{R}^d)$，满足 $\operatorname{supp}\eta\subset B_1(0)$ 且 $\int_{B_1(0)}\eta(x)\,dx=1$。

例如可以取$$
\eta(x)=
\begin{cases}
c\exp\left(\dfrac{1}{|x|^2-1}\right)，&|x|<1，\\
0，&|x|\geq1，
\end{cases}
$$

其中 $c>0$ 使得 $\eta$ 的积分为 $1$。令 $\eta_\varepsilon(x)=\varepsilon^{-d}\eta(x/\varepsilon)$，则 $u_\varepsilon=u*\eta_\varepsilon\in C^\infty(U_\varepsilon)$，其中$$U_\varepsilon =\{x\in U:\operatorname{dist}(x,\partial U)>\varepsilon\}。$$（原文此处使用 $U$，未沿用前文的 $\Omega$ 记号，照录。）

另一方面，$$
\begin{aligned}
u_\varepsilon(x)
&=\int_{B_\varepsilon(0)}u(x-y)\eta_\varepsilon(y)\,dy\\
&=\int_0^\varepsilon\int_{\partial B_r(0)}
u(x-y)\eta_\varepsilon(r)\,dS(y)\,dr\\
&=\int_0^\varepsilon|\partial B_r(0)|\eta_\varepsilon(r)u(x)\,dr\\
&=u(x)\int_{B_\varepsilon(0)}\eta_\varepsilon(y)\,dy\\
&=u(x)。
\end{aligned}
$$

第三行使用了 $u$ 的平均值性质。因此 $u(x)=u_\varepsilon(x)\in C^\infty$。再由定理 4.6，$u$ 是调和函数。$\square$

## 4.3.2 最大值原理

**定理 4.8（调和函数的最大值原理）**：设 $\Omega$ 是有界域，$u\in C^2(\Omega)\cap C(\overline{\Omega})$ 且在 $\Omega$ 中调和，则：

1.（弱最大值原理）$\displaystyle\max_{\overline{\Omega}}u=\max_{\partial\Omega}u$；2.（强最大值原理）若 $\Omega$ 连通，且 $x_0\in\Omega$ 在 $\overline{\Omega}$ 上取得 $u$ 的最大值，则 $u$ 在 $\Omega$ 中为常数。

**证明**：强最大值原理蕴含弱最大值原理，所以只证明强最大值原理。弱最大值原理的证明与定理 3.22 类似，并且可以推广到其他椭圆算子，正如后文将看到的。

令 $M:=u(x_0)$。由平均值性质，如果 $u(x)=M$，则对任意 $B_r(x)\subset\Omega$，$$u(x)=\dashint_{B_r(x)}u(y)\,dy=M。$$由于 $u\leq M$，上式迫使 $u(y)=M$ 对所有 $y\in B_r(x)$ 成立。因此集合$$A=\{x\in\Omega:u(x)=M\}$$在 $\Omega$ 中是相对开集。另一方面，$A$ 是连续函数 $u$ 对单点集 $\{M\}$ 的原像，因此也是闭集。由于 $\Omega$ 连通，唯一同时既开又闭的集合是 $\varnothing$ 或 $\Omega$。又因为 $x_0\in A$，所以 $A\neq\varnothing$，从而 $A=\Omega$。$\square$

**注 4.3**：如果 $\Omega=A\cup B$，其中 $A,B$ 是 $\Omega$ 中不交的相对开集，则 $A=\varnothing$ 或 $B=\varnothing$；满足此性质时称 $\Omega$ 连通。

作为推论，我们得到泊松方程解的唯一性。

**定理 4.9**：设 $\Omega$ 是有界域。如果解$$-\Delta u=f\quad\text{于 }\Omega，\qquad u=g\quad\text{于 }\partial\Omega$$存在于 $C^2(\Omega)\cap C(\overline{\Omega})$ 中，则它是唯一的。

弱最大值原理可以推广到更一般的椭圆算子。下面给出一个例子。

**命题 4.10**：令$$(Lu)(x)=-\Delta u(x)+c(x)u(x)，$$其中 $c\in C(\Omega)$ 且 $c\geq0$。如果 $u\in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $Lu\leq0$ 于 $\Omega$，则$$\max_{\overline{\Omega}}u(x) \leq\max_{\partial\Omega}u^+(x)， \qquad u^+=\max(u,0)。$$

**证明**：令 $x_0\in\operatorname*{arg\,max}_{\overline{\Omega}}u(x)$。如果 $x_0\in\partial\Omega$ 或 $u(x_0)\leq0$，则结论显然。假设 $u(x_0)>0$ 且 $x_0\in\Omega$。先假设严格不等式 $Lu<0$ 在 $\Omega$ 中成立。由于 $x_0$ 是内点最大值点，$\operatorname{Hess}u(x_0)$ 半负定，所以$$-\Delta u(x_0)\geq0，\qquad c(x_0)u(x_0)\geq0，$$从而 $Lu(x_0)\geq0$，矛盾。

对于一般的 $Lu\leq0$，令$$v_\varepsilon(x)=u(x)-\varepsilon|x|^2。$$则$$Lv_\varepsilon=Lu-\varepsilon\cdot2d<0。$$（原文此处按 $L=-\Delta+c(x)$ 计算 $Lv_\varepsilon$ 的公式似有不一致，照录。）

由刚才已经证明的情形，$$\max_{\overline{\Omega}}v_\varepsilon \leq\max_{\partial\Omega}v_\varepsilon^+。$$令 $\varepsilon\to0^+$，利用 $v_\varepsilon$ 一致收敛到 $u$，即得结论。$\square$

## 4.3.3 热方程的平均值性质

热方程也具有平均值性质，从而可以得到强最大值原理。令$$E(t,x;r) =\left\{(s,y)\in\mathbb{R}^{n+1}:s\leq t,\ G_{t-s}(x-y)\geq\frac1{r^n}\right\},$$其中 $G$ 是热核。

**定理 4.11**：设 $u\in C^{1,2}(\Omega_T)$ 且 $u_t=\Delta u$ 于 $\Omega$。则当 $E(t,s;r)\subset\Omega_T$ 时，$$u(t,x)=\frac1{4r^n} \iint_{E(t,x;r)} u(s,y)\frac{|x-y|^2}{(t-s)^2}\,dy\,ds。$$证明见 [1, 2.3.2 定理 3]。

（原文此处写作 $E(t,s;r)$，照录。）

## 4.3.4 调和函数的其他性质

### 导数的局部估计

**定理 4.12**：设 $u$ 在 $\Omega\subset\mathbb{R}^d$ 中调和。则对所有 $B_r(x_0)\subset\Omega$ 以及满足 $|\alpha|=k$ 的多重指标，有$$|D^\alpha u(x_0)| \leq\frac{c_k}{r^{d+k}}\|u\|_{L^1(B_r(x_0))}，$$其中 $c_0=\frac1{\alpha_d}$，$c_k=\frac{(2^{d+1}dk)^k}{\alpha_d}$。

下面给出这个结果的一些应用。

**应用 1：调和函数的解析性。**设 $u$ 在 $\Omega$ 中调和。我们要证明，对每个 $x_0\in\Omega$，Taylor 展开$$u(x)=\sum_\alpha\frac{D^\alpha u(x_0)}{\alpha!}(x-x_0)^\alpha$$具有正的收敛半径。事实上，由定理 4.12，当 $|x-x_0|\leq s$ 时，$$
\begin{aligned}
\sum_\alpha\left|
\frac{D^\alpha u(x_0)}{\alpha!}(x-x_0)^\alpha\right|
&\leq\sum_{k=0}^{\infty}\sum_{|\alpha|=k}
\left|\frac{D^\alpha u(x_0)}{\alpha!}\right|s^k\\
&\leq\sum_{k=0}^{\infty}
\frac{s^k}{r^{d+k}}\frac{(2^{d+1}dk)^k}{\alpha_d}
\sum_{|\alpha|=k}\frac1{\alpha!}。
\end{aligned}
$$

注意$$d^k=(1+\cdots+1)^k =\sum_{|\alpha|=k}\frac{k!}{\alpha!}，$$并且$$\lim_{n\to\infty}\frac{k}{\sqrt[k]{k!}}=e。$$（原文此处极限指标写作 $n$，但被取极限的式子使用 $k$，照录。）

所以存在某个 $c>0$，使得$$k^k\sum_{|\alpha|=k}\frac1{\alpha!} =\frac{d^k}{k!}\leq c^k。$$结论成立。

**应用 2：**

**定理 4.13（刘维尔定理）**：如果 $u$ 在 $\mathbb{R}^d$ 中调和且有界，则 $u$ 是常数。

**证明**：由定理 4.12，$$|Du(x_0)| \leq\frac{C}{r^{d+1}}\|u\|_{L^1(B_r(x_0))} \leq\frac{C\|u\|_{L^\infty}}{r} \longrightarrow0，\qquad r\to\infty。$$所以 $\nabla u\equiv0$，结论成立。$\square$

**应用 3：**

**命题 4.14**：设 $f\in C_c^2(\mathbb{R}^d)$，$d\geq3$。则方程 $-\Delta u=f$ 的所有有界解均可写为$$u(x)=(\Phi*f)(x)+c，$$其中 $c$ 是常数。

**证明**：当 $d\geq3$ 时，$u=\Phi*f$ 有界且满足 $-\Delta u=f$。如果 $\widetilde u$ 是另一个解，则 $v=\widetilde u-u$ 在 $\mathbb{R}^d$ 中调和且有界，由定理 4.13，$v$ 是常数。$\square$

现在证明定理 4.12。

**定理 4.12 的证明**：对 $k$ 进行归纳。

设 $u$ 调和，则 $\partial_{x_j}u$ 也调和。由平均值性质，$$
\begin{aligned}
|(\partial_{x_j}u)(0)|
&=\left|\dashint_{B_{r/2}}\partial_{x_j}u\,dx\right|\\
&=\frac1{|B_{r/2}|}\left|\int_{B_{r/2}}\partial_{x_j}u\,dx\right|\\
&=\frac1{|B_{r/2}|}\left|\int_{\partial B_{r/2}}u\,n_i\,dS(x)\right|\\
&\leq\frac{|\partial B_{r/2}|}{|B_{r/2}|}
\|u\|_{L^\infty(B_{r/2})}\\
&\leq\frac{|\partial B_{r/2}|}{|B_{r/2}|}
\frac1{|B_{r/2}|}\|u\|_{L^1(B_r)}\\
&=\frac{d}{r/2}\cdot\frac1{\alpha_d(r/2)^d}
\|u\|_{L^1(B_r)}。
\end{aligned}
$$

（原文此处写作 $n_i$，尽管前文的导数是 $\partial_{x_j}$，照录。）

所以结论对 $k=1$ 成立。

假设对所有 $|\,\beta\,|=k-1$ 有$$|D^\beta u(x_0)| \leq\frac{c_{k-1}}{s^{d+k-1}} \|u\|_{L^1(B_s(x_0))}， \qquad\forall s>0。$$令 $D^\alpha=\partial_{x_j}D^\beta$。则$$|D^\alpha u(x_0)| \leq\frac{d}{s}\|D^\beta u\|_{L^\infty(B_s(x_0))} \leq\frac{d\,c_{k-1}}{s(r-s)^{d+k-1}} \|u\|_{L^1(B_r(x_0))}。$$为了优化 $s(r-s)^{d+k-1}$，取$$s=\frac rk，\qquad r-s=\frac{(k-1)r}{k}，$$即得结论。$\square$

### 哈纳克不等式

**定理 4.15**：设 $u\geq0$ 在 $\Omega$ 中调和，且 $V\subset\overline V\subset\Omega$，其中 $V$ 有界且连通。则存在只依赖于 $V$ 的常数 $C=C(V)$，使得$$\inf_Vu\leq C\cdot\sup_Vu。$$

**证明**：令 $r=\frac14\operatorname{dist}(V,\partial\Omega)$。如果 $|x-y|\leq r$ 且 $x,y\in\Omega$，则$$
\begin{aligned}
u(x)
&=\dashint_{B_{2r}(x)}u\\
&\geq\frac{|B_r|}{|B_{2r}|}
\left(\dashint_{B_r(y)}u\right)\\
&=\frac1{2^d}u(y)。
\end{aligned}
$$

由于 $\overline V$ 紧，存在 $z_1,\ldots,z_N\in\overline V$，使得$$\overline V\subset\bigcup_{j=1}^NB_r(z_j)。$$对任意 $x,y\in V$，存在点链$$w_0=x,w_1,\ldots,w_m=y， \qquad m\leq2N+1，$$满足 $|w_i-w_{i+1}|\leq r$。因此 $u(x)\leq2^{d(2N+1)}u(y)$。结论成立。$\square$

# 4.4 $L^2$ 稳定性

**命题 4.16**：设 $u\in C^2(\Omega)\cap C(\overline{\Omega})$ 满足$$-\Delta u+cu=f\quad\text{于 }\Omega，\qquad u=0\quad\text{于 }\partial\Omega， \tag{4.11}$$其中 $c(x)\geq0$ 于 $\Omega$，且 $f\in L^2(\Omega)$。如果 $\Omega$ 有界，则$$\int_\Omega|u|^2+\int_\Omega|\nabla u|^2 \leq C\int_\Omega f^2。 \tag{4.12}$$如果进一步有 $c(x)\geq c_0>0$，则对任意 $\Omega$，$$\int_\Omega|\nabla u|^2 +\frac{c_0}{2}\int_\Omega|u|^2 \leq C\int_\Omega f^2。$$

**证明**：将（4.11）两边乘以 $u$，并使用分部积分，得到$$\int_\Omega|\nabla u|^2+c(x)|u|^2 =\int_\Omega fu。 \tag{4.13}$$若 $\Omega$ 有界，由定理 4.28，有$$
\begin{aligned}
\int_\Omega|\nabla u|^2
&\leq\frac1{2\varepsilon}\int_\Omega f^2
+\frac{\varepsilon}{2}\int_\Omega u^2\\
&\leq\frac1{2\varepsilon}\int_\Omega f^2
+\frac{\varepsilon K}{2}\int_\Omega|\nabla u|^2。
\tag{4.14}
\end{aligned}
$$

选取足够小的 $\varepsilon>0$，即可得到 $\int_\Omega|\nabla u|^2\leq C\int_\Omega f^2$，再次使用定理 4.28，便得到（4.12）。

现在假设 $c\geq c_0$。由（4.13），$$\int_\Omega|\nabla u|^2+c_0\int_\Omega|u|^2 \leq\frac1{2\varepsilon}\int_\Omega f^2 +\frac{\varepsilon}{2}\int_\Omega|u|^2。 \tag{4.15}$$取 $\varepsilon=c_0>0$，即得（4.12）。

（原文此处引用（4.12），但该编号对应有界域情形的估计；照录。）$\square$

# 4.5 $L^\infty$ 稳定性

**定理 4.17**：设 $\Omega$ 是有界域。设 $u\in C^2(\Omega)\cap C(\overline{\Omega})$ 满足$$-\Delta u+cu=f(x)\quad\text{于 }\Omega，\qquad u(x)=g(x)\quad\text{于 }\partial\Omega，$$其中 $c\geq0$。则存在常数 $C$，使得$$\max_{\overline{\Omega}}|u| \leq C\left(\sup_\Omega|f|+\max_{\partial\Omega}|g|\right)。$$定理 4.17 是下面比较原理的推论。

**引理 4.18**：令 $L=-\Delta+c$。如果 $Lu\leq Lv$ 于 $\Omega$ 且 $u\leq v$ 于 $\partial\Omega$，则 $u\leq v$ 于 $\overline{\Omega}$。

比较原理与之前一样，可以由弱最大值原理推出。

**引理 4.19**：如果 $Lu\leq0$ 于 $\Omega$，则$$\max_{\overline{\Omega}}u \leq\max_{\partial\Omega}u^+， \qquad u^+=\max(u,0)。$$

**证明**：先假设 $Lu<0$ 于 $\Omega$。令 $x_0=\operatorname*{arg\,max}_{\overline{\Omega}}u(x)$。如果 $u(x_0)\leq0$ 或 $x_0\in\partial\Omega$，则结论显然。现在假设$$x_0\in\Omega，\qquad u(x_0)>0。 \tag{4.16}$$则 $\operatorname{Hess}u(x_0)$ 半负定，从而 $-\Delta u(x_0)\geq0$。由于 $c\geq0$，有 $Lu(x_0)\geq0$，这与（4.16）矛盾。因此（4.16）不可能发生。

对一般的 $Lu\leq0$，考虑$$u_\varepsilon(x)=u(x)+\varepsilon(e^{x_1}-L)，$$其中 $L$ 足够大，使得对所有 $x\in\Omega$ 都有 $e^{x_1}-L\leq0$。于是$$Lu_\varepsilon =Lu-\varepsilon e^{x_1} +c(x)\varepsilon(e^{x_1}-L)<0。$$由已经证明的情形，$$\max_{\overline{\Omega}}u_\varepsilon \leq\max_{\partial\Omega}u_\varepsilon^+。$$令 $\varepsilon\downarrow0$，并使用 $u_\varepsilon\to u$ 于 $\Omega$ 上一致收敛，便得到结论。$\square$

现在由引理 4.18 推出定理 4.17。

**证明**：令 $w=G+F(M-\lambda e^{x_1})$，其中$$G=\max_{\partial\Omega}|g|，\qquad F=\sup_\Omega|f|。$$我们要适当地选取 $M,\lambda$，使得 $Lw\geq f$ 于 $\Omega$ 且 $w\geq g$ 于 $\partial\Omega$。不妨设$$\Omega\subset[-L,L]\times\mathbb{R}^{d-1}。$$则$$Lw=c\left(G+F(M-\lambda e^{x_1})\right)+F\lambda e^{x_1}\geq F，$$只要$$\lambda e^{-L}\geq1，\qquad M\geq\lambda e^L。$$取 $\lambda=e^L$、$M=e^{2L}$ 即可满足这些条件。对于这样的 $\lambda,M$，在 $\partial\Omega$ 上有$$w\geq G\geq g。$$因此 $v=u-w$ 满足$$Lv\leq0\quad\text{于 }\Omega，\qquad v\leq0\quad\text{于 }\partial\Omega，$$由引理 4.19，$$\max_{\overline{\Omega}}(u-w)\leq0。$$从而$$\max_{\overline{\Omega}}u \leq\max_{\overline{\Omega}}w \leq G+e^{2L}F。$$同理，$z=-u-w$ 满足$$Lz\leq0\quad\text{于 }\Omega，\qquad z\leq0\quad\text{于 }\partial\Omega，$$所以$$\max_{\overline{\Omega}}(-u) \leq\max_{\overline{\Omega}}w \leq G+e^{2L}F。$$合并上述两个不等式即得所需结论。$\square$

---
title: Honor PDE 课程讲义 - 4.8.4 自由边界条件
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 13
---

# 4.8.4 自由边界条件

接下来简要讨论诺伊曼边界条件$$-\Delta u=f\quad\text{于 }\Omega，\qquad \frac{\partial u}{\partial n}=0\quad\text{于 }\partial\Omega。 \tag{4.38}$$首先，重要的一点是，（4.38）要有解，必须满足“相容性条件”。

**命题 4.32**：方程（4.38）存在解的必要条件是 $\int_\Omega f=0$。

**证明**：由分部积分，$$0=\int_{\partial\Omega}\frac{\partial u}{\partial n}\cdot1 =\int_\Omega(\Delta u)\cdot1 =\int_\Omega-f。$$ $\square$

因此，泛函 $I[u]$ 对 $u$ 加上常数保持不变，即$$I[u+C]=I[u]，\qquad\forall C\in\mathbb{R}。$$为了定义变分问题，泛函 $I$ 仍取相同的形式，但定义域改为 $H^1(\Omega)$，也就是说完全不施加边界条件。这就是为什么（4.38）中的边界条件也称为“自由边界条件”。

**命题 4.33**：$u$ 是 $C^2(\Omega)\cap C^1(\overline\Omega)$ 中 $I[u]$ 的极小化子，当且仅当它满足（4.38）。

**证明**：“如果”方向与之前类似。这里证明“只有如果”方向。

设 $u$ 是极小化子。对任意 $\varphi\in C_0^\infty(\Omega)$，$u+\varphi\in C^2(\Omega)\cap C^1(\overline\Omega)$，因此 $i(\varepsilon)=I[u+\varepsilon\varphi]\geq I[u]$，对所有 $\varepsilon>0$ 成立。

像之前一样，通过计算 $i'(0)$ 得到 $I[\cdot]$ 的一阶变分：$$
\begin{aligned}
i'(0)
&=\int_\Omega\nabla u\cdot\nabla\varphi-f\varphi\\
&=\int_\Omega(-\Delta u-f)\varphi
+\int_{\partial\Omega}\frac{\partial u}{\partial n}\varphi。
\end{aligned}
\tag{4.39}
$$

由于 $\varphi=0$ 于 $\partial\Omega$，第二项为 $0$。由引理 4.25，$\Delta u+f=0$ 于 $\Omega$。

现在令 $\varphi\in C^\infty(\overline\Omega)$ 任意。（4.39）仍成立，但第一项为 $0$，因为 $\Delta u+f=0$ 于 $\Omega$。因此$$\int_{\partial\Omega}\frac{\partial u}{\partial n}\varphi=0， \qquad\forall\varphi\in C^\infty(\overline\Omega)。$$这类似于引理 4.25，将推出 $\partial u/\partial n=0$ 于 $\partial\Omega$。$\square$

像之前一样，令 $u_n$ 是一个极小化序列。我们希望使用命题 4.29 提取收敛子列。但（4.36）不可能对任意 $u\in H^1(\Omega)$ 成立，因为给 $u$ 加上常数时，右端不变，而左端可以任意大。另一方面，由命题 4.32，泛函 $I[u]$ 对加上常数保持不变。我们可以利用这一点。

**命题 4.34**：设 $\Omega$ 是有界域。存在 $K=K(\Omega)$，使得$$\int_\Omega|u-\overline u|^2 \leq K\int_\Omega|\nabla u|^2，\qquad \overline u:=\frac1{|\Omega|}\int_\Omega u。 \tag{4.40}$$

**证明**：为说明这一思想，只处理一维情形。令 $\Omega=(a,b)$。此时 $H^1(a,b)$ 与如下函数空间一致：函数在 $(a,b)$ 上绝对连续，且其导数属于 $L^2(\Omega)$。

由介值定理，存在 $x_0\in(a,b)$，使得 $u(x_0)=\overline u$。对任意 $x\in(a,b)$，由 Cauchy–Schwarz 不等式，$$|u(x)-u(x_0)|^2 \leq\left[\int_{x_0}^x|u'(s)|\,ds\right]^2 \leq(b-a)\int_a^b|u'(s)|^2\,ds。$$对 $x$ 积分，得到（4.40），其中 $K=(b-a)^2$。$\square$

现在可以证明 $I[\cdot]$ 在 $H^1(\Omega)$ 中存在极小化子。

**命题 4.35**：存在 $u_*\in H^1(\Omega)$，使得$$I[u_*]=\inf_{u\in H^1(\Omega)}I[u]。$$

**证明**：令 $u_n$ 是一个极小化序列。由于 $I[\cdot]$ 对给 $u$ 加上常数不变，不妨设 $\int_\Omega u_n=0$；否则就从 $u_n$ 中减去 $\overline u_n$。于是由命题 4.34，$\|u_n\|_{L^2}\leq K\|\nabla u_n\|_{L^2}$。

其余论证与命题 4.31 相同。$\square$

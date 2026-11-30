---
title: "代数几何 II 21：Zariski 主定理及其推论"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-21
category: mathematics/algebraic-geometry/scholze-ag2
order: 21
---

# 21. Zariski 主定理及其推论

现在尝试应用定理 20.5 来证明 Zariski 主定理。

**定理 21.1（Zariski 主定理）**：设 $f:X\to Y$ 是整诺特概形之间的双有理射影态射，且 $Y$ 正常。则对所有 $y\in Y$，$X_y$ 都是连通的。

**注 21.2**：更强的陈述是，纤维 $X_y$ 实际上是几何连通的，即对任意代数闭域扩张 $\overline{k(y)}$，都有
$$
X_y\times_{\operatorname{Spec}k(y)}\operatorname{Spec}\overline{k(y)}
$$
连通。见注 21.3。

*证明*：这是局部陈述，因此不妨设 $Y=\operatorname{Spec}A$，其中 $A$ 是诺特环。先证明
$$
f_*\mathcal O_X\simeq\mathcal O_Y，
$$
等价地，证明
$$
A\longrightarrow H^0(X,\mathcal O_X)
$$
是同构。由上同调有限性的一般结果（见定理 13.1），
$$
\widetilde A:=H^0(X,\mathcal O_X)
$$
是有限的 $A$-代数，即有限生成的 $A$-模。我们还知道 $\widetilde A$ 是整的，并且当 $K=\operatorname{Frac}(A)$ 时，
$$
K\longrightarrow\widetilde A\otimes_AK
$$
是同构。事实上，$f$ 双有理意味着底变换
$$
X\times_{\operatorname{Spec}A}\operatorname{Spec}K\longrightarrow\operatorname{Spec}K
$$
是同构，因为 $\operatorname{Spec}K$ 只有一个点，而这个映射正对应于上面所说的同构。

由于 $\widetilde A$ 是整的，我们得到
$$
A\subseteq\widetilde A\subseteq\widetilde A\otimes_AK=K。
$$
但 $A$ 正常，且 $A\subseteq\widetilde A$ 是有限扩张，因此 $\widetilde A=A$。于是
$$
A\simeq H^0(X,\mathcal O_X)。
$$

现在注意，更一般地，若 $f:X\to Y$ 只是诺特概形之间的射影态射，且
$$
f_*\mathcal O_X\longrightarrow\mathcal O_Y
$$
是同构，那么对所有 $y\in Y$，$X_y$ 都是连通的。为证明这一点，假设不然，写成
$$
X_y=Z_0\amalg Z_1，
$$
其中 $Z_0,Z_1$ 是 $X_y$ 的不交并，并且二者都开且闭。令
$$
X_n=X\times_Y\operatorname{Spec}(\mathcal O_{Y,y}/\mathfrak m_y^n)。
$$
由于 $|X_n|=|X_y|$，$X_n$ 也是不连通的，因此
$$
X_n=Z_{0,n}\amalg Z_{1,n}。
$$
于是对每个 $n$，存在幂等元 $e_{0,n},e_{1,n}\in H^0(X_n,\mathcal O_{X_n})$，满足
$$
e_{0,n}=\begin{cases}1&\text{在 }Z_{0,n}\text{ 上},\\0&\text{在 }Z_{1,n}\text{ 上},\end{cases}
\qquad
e_{1,n}=\begin{cases}0&\text{在 }Z_{0,n}\text{ 上},\\1&\text{在 }Z_{1,n}\text{ 上}。\end{cases}
$$
这些幂等元随 $n$ 相容，于是得到
$$
e_0,e_1\in\varprojlim_nH^0(X_n,\mathcal O_{X_n})。
$$
由定理 20.5，这个逆极限就是
$$
(f_*\mathcal O_X)^\wedge_y\simeq\widehat{\mathcal O}_{Y,y}；
$$
第二个同构来自 $f_*\mathcal O_X=\mathcal O_Y$ 的假设。因此 $e_0,e_1\in\widehat{\mathcal O}_{Y,y}$。这是一个局部环，而
$$
\operatorname{Spec}\widehat{\mathcal O}_{Y,y}
$$
是连通的；但 $e_0,e_1$ 给出了一个分解，这就矛盾了。 $\square$

**注 21.3**：为了得到几何连通纤维的陈述，使用 $f_*\mathcal O_X\simeq\mathcal O_Y$ 在平坦底变换 $Y'\to Y$ 下保持不变这一事实。若 $k=\overline{k(y)}$，可以找到一个平坦映射 $Y'\to Y$，将某个点 $y'$ 映到 $y$，且
$$
k(y')=k。
$$
对 $Y'$ 应用上面的结果即可。

为了看出平坦映射 $Y'\to Y$ 的存在性，不妨取 $Y=\operatorname{Spec}\mathcal O_{Y,y}$ 为局部概形。此时 $k$ 是各个 $k(x)$ 的递增并，其中 $x\in k$，并且对某个首一多项式 $p\in k[x]$，有
$$
k(x)\simeq k[x]/p。
$$
将 $p$ 提升为 $\widetilde p\in\mathcal O_{Y,y}[x]$ 中的另一个首一多项式。于是
$$
\mathcal O_{Y,y}[x]/\widetilde p
$$
是 $\mathcal O_{Y,y}$ 上有限自由的，所以可以假设 $k=k(x)$。再取这些扩张的“并”，就得到所需映射。

定理 20.5 的另一个应用是下面的定理，称为 Stein 因子分解。

**定理 21.4（Stein 因子分解）**：设 $f:X\to Y$ 是诺特概形之间的射影态射。则存在唯一（在唯一同构意义下）的分解
```tikz {embedFontCss=true}
\begin{tikzcd}
X \arrow[r,"\widetilde f"] \arrow[dr,"f"'] & \widetilde Y \arrow[d,"g"] \\
& Y
\end{tikzcd}
```
使得 $g$ 是有限态射，且
$$
\widetilde f_*\mathcal O_X\simeq\mathcal O_{\widetilde Y}。
$$

*证明*：唯一性只需局部证明，因此不妨设 $Y=\operatorname{Spec}A$。由于 $g$ 有限，$\widetilde Y$ 是仿射的，写作 $\widetilde Y=\operatorname{Spec}\widetilde A$；而
$$
\widetilde f_*\mathcal O_X\simeq\mathcal O_{\widetilde Y}
$$
等价于
$$
\widetilde A\simeq H^0(X,\mathcal O_X)。
$$
于是唯一性成立。

存在性也可以局部证明，并且由于它在唯一同构意义下唯一，可以直接粘合为全局陈述。令 $Y=\operatorname{Spec}A$，定义
$$
\widetilde Y=\operatorname{Spec}H^0(X,\mathcal O_X)。
$$
由定理 13.1，这在 $Y$ 上是有限的。映射 $X\to\widetilde Y$ 等价于环映射
$$
H^0(X,\mathcal O_X)\longrightarrow H^0(X,\mathcal O_X)，
$$
这里取恒等映射，从而得到上面的图。由 $\widetilde Y$ 的定义，还显然有
$$
\widetilde f_*\mathcal O_X\simeq\mathcal O_{\widetilde Y}。
$$

其要点是：射影态射的几何纤维的连通分支可能发生的变化，完全由一个有限态射控制。Zariski 主定理的一种解释是：当底概形正常时，不存在非平凡的有限双有理扩张。例如，若我们有一个底概形也是紧合光滑曲线的曲线族，奇点可能不时出现，但纤维永远不会“变成”不连通。

**推论 21.5**：设 $f:X\to Y$ 是诺特概形之间的射影态射，$X,Y$ 都整且 $Y$ 正常。假设对每个 $y\in Y$，$X\times_Y\operatorname{Spec}k(y)$ 连通（即在唯一一般点 $\eta$ 处，$X_\eta$ 几何连通），则对所有 $y\in Y$，$X_y$ 都几何连通。

*证明*：令 $Y=\operatorname{Spec}A$，取 $f$ 的 Stein 因子分解：
```tikz {embedFontCss=true}
\begin{tikzcd}
X \arrow[r,"\widetilde f"] \arrow[dr,"f"'] & \widetilde Y \arrow[d,"g"] \\
& Y
\end{tikzcd}
```
有
$$
\widetilde A=H^0(X,\mathcal O_X)，
$$
所以只需证明 $\widetilde Y\simeq Y$。注意 $\widetilde A$ 是 $A$ 上有限且整的，并且对 $k=k(y)$，$\widetilde A\otimes_Ak$ 在 $k$ 上连通。类似定理 21.1 的证明，平坦底变换给出
$$
\widetilde A\otimes_Ak\simeq H^0\bigl(X\times_Y\operatorname{Spec}k,\mathcal O_{X\times_Y\operatorname{Spec}k}\bigr)。
$$
若 $X\times_Y\operatorname{Spec}k$ 是约化的，则得到
$$
\widetilde A\otimes_Ak\simeq k，
$$
从而由忠实平坦下降，$\widetilde A\otimes_Ak=k$。于是
$$
A\subseteq\widetilde A\subseteq k，
$$
其中 $A\subseteq\widetilde A$ 有限且 $A$ 正常，故 $A=\widetilde A$。

一般地，我们只有
$$
(\widetilde A\otimes_Ak)_{\mathrm{red}}\simeq k。
$$
令 $K=\operatorname{Frac}(A)$，并记 $\widetilde K=\operatorname{Frac}(\widetilde A)$。于是 $K\subseteq\widetilde K$ 是纯不可分扩张，所以需要下面的引理。

**引理 21.6**：设 $A$ 是正常诺特环，$K=\operatorname{Frac}(A)$，且 $K'/K$ 是有限的纯不可分域扩张。若
$$
A\subseteq A'\subseteq K'
$$
且 $A'$ 在 $A$ 上有限，则
$$
\operatorname{Spec}A'\longrightarrow\operatorname{Spec}A
$$
是一个泛同胚。

假设这个引理，则对每个 $y\in Y$，令 $k=k(y)$，并将整个 Stein 因子分解作底变换：
```tikz {embedFontCss=true}
\begin{tikzcd}
X_k \arrow[r] \arrow[d] & X \arrow[d] \\
\widetilde Y_k \arrow[r] \arrow[d] & \widetilde Y \arrow[d] \\
\operatorname{Spec}k \arrow[r] & Y
\end{tikzcd}
```
上面的引理说明 $|\widetilde Y_k|$ 只有一个点，而 Stein 因子分解说明 $|X_k|$ 是连通的。 $\square$

**注 21.7**：若上面证明中的 $k$ 是完全域，则作为 $\operatorname{Spec}k$ 上概形的 $X$ 是约化的，会推出
$$
X\times_{\operatorname{Spec}k}\operatorname{Spec}\overline k
$$
也是约化的。事实上，对 $k$ 的任意有限可分扩张 $k'/k$，由于 $k$ 完全，$\operatorname{Spec}k'$ 在 $\operatorname{Spec}k$ 上有限 étale。这说明
$$
X\times_{\operatorname{Spec}k}\operatorname{Spec}k'
$$
在 $\operatorname{Spec}k$ 上有限 étale。再使用：若 $X$ 约化且 $Y\to X$ 有限 étale，则 $Y$ 约化。若 $X=\operatorname{Spec}A$ 是仿射的，则
$$
X\times_{\operatorname{Spec}k}\operatorname{Spec}\overline k=\operatorname{Spec}(A\otimes_k\overline k)，
$$
而 $A\otimes_k\overline k$ 正是所有有限可分扩张 $k'/k$ 上的 $A\otimes_kk'$ 的余极限。这个余极限中的元素都是约化的，因此余极限也是约化的。

不过对一般域，这一结论失败。例如取
$$
k=\mathbb F_p(T)，\qquad X=\operatorname{Spec}\mathbb F_p(T^{1/p})，
$$
则
$$
X\times_{\operatorname{Spec}k}\operatorname{Spec}\overline k
=\operatorname{Spec}\overline k[X]/(X^p-T)
=\operatorname{Spec}\overline k[X]/(X-T^{1/p})^p，
$$
它不是约化的。这正是证明中需要引理 21.6 的原因。

**注 21.8**：到目前为止所作的一切，将“射影”换成“紧合”也仍然成立。此时我们还没有给出一般情形下射影态射的定义，即底概形非仿射时的定义；而最佳的全局化方式并不十分清楚。注意，并非总有：若 $X\to\operatorname{Spec}A=Y$ 是紧合态射且局部于 $Y$ 射影，则 $f$ 射影。亏格为 $1$ 的曲线族中可能发生奇怪的事情。例如有下面的命题。

**命题 21.9**：设 $f:X\to\operatorname{Spec}A=Y$ 是诺特概形之间相对维数为 $1$ 的光滑紧合态射，$Y$ 连通，且
$$
f_*\mathcal O_X\simeq\mathcal O_Y。
$$
则 $g_y=g(X_y)$ 与 $y\in Y$ 无关；若 $g\ne1$，则 $f$ 是射影的；若 $g=1$ 且存在截面 $Y\to X$，则 $f$ 也是射影的。

注意，当 $g=1$ 时这个命题一般不成立；在证明过程中会清楚地看到障碍。

*证明*：由 $\mathcal O_X$ 在 $Y$ 上平坦，
$$
1-g_y=\chi(X_y,\mathcal O_{X_y})。
$$
由练习 11.4 所证明的完美复形性质，$R\Gamma(X,\mathcal O_X)$ 是完美复形，这说明 $\chi(X_y,\mathcal O_{X_y})$ 局部常值。由于 $Y$ 连通，它实际上是常数，因此 $g_y$ 也是常数。记这个常数为 $g$。

为了证明 $X$ 拟射影（见文献 [7] 定理 25.7），从而由于 $f$ 是紧合的而射影，我们希望在这些纤维上找到一个充足线丛。因为 $f$ 是相对维数为 $1$ 的光滑态射，$\Omega^1_{X/Y}$ 是一个线丛。我们断言：若 $g=0$，则 $(\Omega^1_{X/Y})^\vee$ 充足；若 $g\ge2$，则 $\Omega^1_{X/Y}$ 充足。

当 $Y=\operatorname{Spec}k$、$k$ 为域时，这由黎曼–洛赫定理清楚得到，因为
$$
\deg\Omega^1_{X/k}=2g-2，
$$
并且线丛 $L$ 充足当且仅当 $\deg L>0$，后者也是黎曼–洛赫定理的推论（例如见 Peter 的“Jacobians of Curves”讲座）。对一般的 $Y$，使用下面的命题。

**命题 21.10**：设 $f:X\to Y=\operatorname{Spec}A$ 是诺特概形之间的光滑紧合态射，$Y$ 连通，$f_*\mathcal O_X\simeq\mathcal O_Y$，且 $L$ 是 $X$ 上的线丛。则：

1. 映射 $y\mapsto\deg(L|_{X_y})$ 是常数，记其值为 $d$；
2. 如果 $d>0$，则 $L$ 是充足线丛。

*证明*：第一部分由黎曼–洛赫定理给出
$$
\chi(X_y,L|_{X_y})=\deg(L|_{X_y})+1-g_y。
$$
我们已经知道亏格函数和 Euler 示性数函数在 $Y$ 上局部常值，因此次数函数也是局部常值；由于 $Y$ 连通，它是常数。

对第二部分，先说明如果 $\deg L>2g-2$，则
$$
R^1f_*L=0
$$
且 $f_*L$ 局部自由。注意对 $i>1$ 有 $R^if_*L=0$；由最高次数的底变换，
$$
R^1f_*L\otimes k(y)\longrightarrow H^1(X_y,L|_{X_y})
$$
是同构。然而根据 Serre 对偶，右边与
$$
H^0\bigl(X_y,L|_{X_y}^{\vee}\otimes\Omega^1_{X_y/k(y)}\bigr)
$$
对偶；由于度数原因，这个群为零。因此所有纤维上的 $H^1$ 都消失，从而 $R^1f_*L=0$。这说明 $R\Gamma(X,L)$ 由长度为 $1$ 的有限生成投射 $A$-模复形计算，所以 $f_*L$ 局部自由。

此外，
$$
\operatorname{rk}(f_*L)=\dim H^0(X_y,L|_{X_y})=d+1-g。
$$
特别地，
$$
H^0(X,L)=H^0(Y,f_*L)
$$
是一个有限生成的、秩为 $d+1-g$ 的 $A$-模。令 $M=H^0(X,L)$，由最高次数底变换得到
$$
M\otimes_Ak(y)\longrightarrow H^0(X_y,L|_{X_y})
$$
是同构，这就由下一讲将证明的定理 22.2 得到 $L$ 的充足性。

如果 $g=1$ 但有截面 $s:Y\to X$，注意 $s$ 是闭浸入，因为 $f$ 是紧合的；并且
$$
(I_Y)^\vee
$$
是充足层，因为这个线丛的度数为 $1$。 $\square$

**注 21.11**：在命题 21.9 的情形下，
$$
f_*\mathcal O_X\simeq\mathcal O_Y
$$
当且仅当 $f$ 具有几何连通纤维。一个方向隐藏在定理 21.1 的证明中。反过来，对所有 $y\in Y$，有
$$
H^0\bigl(X\times_Y\operatorname{Spec}k(y),\mathcal O_{X\times_Y\operatorname{Spec}k(y)}\bigr)=k(y)。
$$
概形 $X\times_Y\operatorname{Spec}\overline{k(y)}$ 连通且光滑，因此约化。于是
$$
H^0\bigl(X\times_Y\operatorname{Spec}k(y),\mathcal O_{X\times_Y\operatorname{Spec}k(y)}\bigr)=k(y)。
$$
现在有因子分解图
```tikz {embedFontCss=true}
\begin{tikzcd}
k(y) \arrow[r] & f_*\mathcal O_X\otimes k(y) \arrow[r,"\alpha"] & H^0\bigl(X\times_Y\operatorname{Spec}k(y),\mathcal O_{X\times_Y\operatorname{Spec}k(y)}\bigr)=k(y)
\end{tikzcd}
```
其复合是同构。因此 $\alpha$ 是满射。于是由下一讲将讨论的上同调底变换，$\mathcal O_Y\to f_*\mathcal O_X$ 在 $y$ 的某个邻域上是同构，进而处处是同构。

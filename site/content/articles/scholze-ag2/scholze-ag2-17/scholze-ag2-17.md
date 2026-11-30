---
title: "代数几何 II 17：$R\\Gamma(X,M)$ 的有限性与黎曼–洛赫"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-17
category: mathematics/algebraic-geometry/scholze-ag2
order: 17
---

# 17. $R\Gamma(X,M)$ 的有限性与黎曼–洛赫

注 16.7 的一个推论如下。

**推论 17.1**：存在谱序列
$$
E_2^{p,q}=\operatorname{Tor}_{-p}^B\bigl(H^q(X,M),B'\bigr)\Longrightarrow H^{p+q}(X',g'^*M)，
$$
并且只有在 $p\le0$ 且 $q\ge0$ 时它才可能非零。[^校注-17-谱序列]

取满足 $H^i(X,M)\ne0$ 的最大 $i$，考察谱序列的右上角，得到
$$
H^i(X',g'^*M)=H^i(X,M)\otimes_BB'，
$$
并且对所有 $j>i$ 都有 $H^j(X',g'^*M)=0$。还要注意，如果所有 $H^q(X,M)$ 都在 $B$ 上平坦，则当 $p\ne0$ 时
$$
\operatorname{Tor}_{-p}^B(-,-)=0，
$$
因而有
$$
H^q(X',g'^*M)=H^q(X,M)\otimes_BB'。
$$
这给出下面的推论。

**推论 17.2**：若 $f:X\to Y$ 是紧合态射，$M$ 是 $X$ 上在 $Y$ 上平坦的相干层，则
$$
R^if_*M=0\qquad\text{对所有 }i>\dim f。
$$

这个结论在更一般的条件下也成立，但这里只需要上述形式。

*证明*：不妨设 $Y=\operatorname{Spec}B$ 是仿射的。取满足 $H^i(X,M)\ne0$ 的最大 $i$；注意这个上同调群是有限生成的 $B$-模。取 $y\in Y$，使得 $y$ 属于 $H^i(X,M)$ 的支集，于是
$$
H^i(X,M)\otimes_Bk(y)\ne0。
$$
然而，由上面的结果，
$$
H^i(X,M)\otimes_Bk(y)=H^i(X_y,g'^*M)，
$$
其中
$$
h':X_y=X\times_Y\operatorname{Spec}k(y)\longrightarrow X，
$$
并且当 $i>\dim X_y$ 时 $H^i(X_y,g'^*M)=0$。因此
$$
i\le\dim X_y\le\dim f，
$$
这与 $i>\dim f$ 矛盾。 $\square$

这基本上就是上一讲末尾所概述的证明。现在我们想证明本课程已经看到、或者将要看到的最重要的有限性结果。

**定理 17.3**：设 $f:X\to Y=\operatorname{Spec}B$ 是紧合态射，$B$ 是诺特环，$M$ 是 $X$ 上在 $Y$ 上平坦的相干层，令 $d=\dim f$。则 $R\Gamma(X,M)$ 与一个由有限生成投射 $B$-模组成的有界复形 $N^\bullet$ 拟同构，并且可以取
$$
N^i=0\qquad\text{当 }i<0\text{ 或 }i>d。
$$

*证明*：我们知道 $R\Gamma(X,M)$ 与如下形式的复形拟同构：
$$
\cdots\longrightarrow0\longrightarrow N'^{0}\longrightarrow\cdots\longrightarrow N'^{m}\longrightarrow0\longrightarrow\cdots，
$$
其中所有 $N'^{i}$ 都是平坦的 $B$-模，并且在次数大于 $d$ 的地方无环。由于 $H^i(X,M)$ 是有限生成的，我们现在只需要下面的事实。

对所有 $0\le i\le d$，存在交换图，其中各行是复形，且 $N^j$ 是有限自由 $B$-模：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=small]
& & & 0 \arrow[r] & N^i \arrow[r] \arrow[d] & \cdots \arrow[r] & N^d \arrow[r] \arrow[d] & 0 \arrow[r] \arrow[d] & \cdots \\
0 \arrow[r] & N'^{0} \arrow[r] & \cdots \arrow[r] & N'^{i-1} \arrow[r] & N'^i \arrow[r] & \cdots \arrow[r] & N'^d \arrow[r] & N'^{d+1} \arrow[r] & \cdots
\end{tikzcd}
```
使得复形的竖直映射的锥在大于 $i$ 的次数上无环。我们对 $i$ 作下降归纳来证明这一点。

当 $i=d$ 时，考虑
$$
\ker(N'^d\longrightarrow N'^{d+1})\twoheadrightarrow H^d(X,M)，
$$
并令 $s_1,\ldots,s_k\in H^d(X,M)$ 是生成元。将它们提升到上述核中的元素，得到映射
$$
f:N^d=B^k\longrightarrow N'^d，
$$
它具有所需性质。为了检验这一点，注意锥的微分涉及
$$
C_f^{d-1}=N^{d-1}\oplus N^d\longrightarrow C_f^d=N'^d\longrightarrow C_f^{d+1}=N'^{d+1}，
$$
而这段序列是正合的。

现在假设我们已有如图 17.4 的情形。于是得到正合列
$$
H^i(N'^\bullet)\longrightarrow H^i(C_f)\longrightarrow H^{i+1}(N^\bullet)。
$$
这说明 $H^i(C_f)$ 是有限生成的。于是可以找到一个 $N^i$ 满射到 $H^i(C_f)$，从而得到图
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
N^i \arrow[r] \arrow[d] & N^{i+1} \arrow[r] \arrow[d] & N^{i+2} \arrow[d] \\
N'^i \arrow[r] & N'^{i+1} \arrow[r] & N'^{i+2}
\end{tikzcd}
```
这正是所需的情形。于是断言成立，我们在 $i=0$ 时得到了图 17.4。

现在考虑锥 $C_f$。它是一个有界的平坦 $B$-模复形，并且除次数 0 外都无环，因此有如下图表：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=small,row sep=large]
0 \arrow[r] & C_f^0 \arrow[rr] \arrow[dr,two heads] & & C_f^1 \arrow[r] & \cdots \arrow[r] & C_f^{m-1} \arrow[rr] \arrow[dr,two heads] & & C_f^m \arrow[r] & 0 \\
& & Z^1 \arrow[ur,hook] & & & & Z^m \arrow[ur,hook]
\end{tikzcd}
```

图中斜箭头表示微分经像（即下一项的核）的分解。[^校注-17-核像]
其中 $Z^j$ 是 $C_f$ 的微分的核（也就是像）。注意映射 $Z^m\to C_f^m$ 是平坦的。像上一讲一样，我们通过下降归纳看到所有 $Z^i$ 都是平坦的 $B$-模。现在令
$$
N^0=\ker(C_f^0\to Z^1)=H^0(C_f)。
$$
它也是平坦的 $B$-模，因为它是平坦模之间满射的核；此外它在诺特环 $B$ 上有限生成。此时回忆，平坦且有限表示等价于有限生成投射。注意
$$
N^0=H^0(C_f)=\ker(N'^0\oplus N^1\longrightarrow N'^1\oplus N^2)，
$$
所以图
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=small]
0 \arrow[r] & N^0 \arrow[r] \arrow[d] & N^1 \arrow[r] \arrow[d] & \cdots \arrow[r] & N^d \arrow[r] \arrow[d] & 0 \\
0 \arrow[r] & N'^0 \arrow[r] & N'^1 \arrow[r] & \cdots \arrow[r] & N'^d \arrow[r] & 0
\end{tikzcd}
```
给出了所需的复形映射。 $\square$

由此定理得到下列推论。

**推论 17.5**：在定理 17.3 的情形下，函数
$$
y\in Y\longmapsto\chi(X_y,M|_{X_y})=\sum_{i\ge0}(-1)^i\dim H^i(X_y,M|_{X_y})
$$
是局部常值的。

**推论 17.6**：在定理 17.3 的情形下，对所有 $i\ge0$，函数
$$
y\in Y\longmapsto\dim H^i(X_y,M|_{X_y})
$$
是上半连续的（在特殊化下可能跳高）。

我们将在第 22 讲回到上述推论中的后一个推论，见推论 22.3 和 22.5；习题 11.4 中还有推论 17.5 的一个版本。现在进入本课程的压轴内容：黎曼–洛赫定理与 Serre 对偶。

在本讲剩余部分，令 $k$ 为代数闭域，$X$ 为光滑射影曲线。回忆，$\operatorname{Div}(X)$ 是闭点上的自由阿贝尔群，$K(X)$ 是函数域。上一学期文献 [7] 的定理 28.7 证明了下面的定理。

**定理 17.7**：下列序列正合：
$$
0\longrightarrow k^\times\longrightarrow K(X)^\times\longrightarrow\operatorname{Div}(X)\longrightarrow\operatorname{Pic}(X)\longrightarrow0。
$$

我们略去下面命题的证明。类似的陈述可见文献 [6] 命题 II.6.4。

**命题 17.8**：次数映射
$$
\operatorname{Div}(X)\longrightarrow\mathbb Z，\qquad\sum n_x[x]\longmapsto\sum n_x
$$
可以下降到 $\operatorname{Pic}(X)$ 上。

黎曼–洛赫定理可以表述如下。

**定理 17.9（黎曼–洛赫）**：对 $X$ 上的任意线丛 $L$，有
$$
\dim_kH^0(X,L)-\dim_kH^1(X,L)=\chi(X,L)=\deg L+1-g，
$$
其中
$$
g=\dim_kH^1(X,\mathcal O_X)。
$$

命题 17.8 与黎曼–洛赫定理等价于下面的定理。

**定理 17.10**：对任意除子 $D$，有
$$
\chi(X,\mathcal O(D))=\deg D+1-g。
$$

事实上，定理 17.10 说明 $\deg(D)$ 只依赖于线丛 $\mathcal O(D)$；因此命题 17.8 相当于对给定的 $L$ 选取满足 $L\simeq\mathcal O(D)$ 的除子 $D$。

*定理 17.10 的证明*：先考虑基例 $D=0$。此时
$$
\chi(X,\mathcal O_X)=\dim_kH^0(X,\mathcal O_X)-\dim_kH^1(X,\mathcal O_X)=1-g，
$$
因为 $\deg D=0$。作归纳时，假设 $D'=D+[x]$。有短正合列
$$
0\longrightarrow\mathcal O(D)\longrightarrow\mathcal O(D')\longrightarrow i_*k(x)\longrightarrow0，
$$
其中 $i:\{x\}\hookrightarrow X$ 是一个点的包含。于是得到上同调长正合列
$$
\begin{aligned}
0\longrightarrow H^0(X,\mathcal O(D))\longrightarrow H^0(X,\mathcal O(D'))\longrightarrow H^0(X,i_*k(x))\\
\longrightarrow H^1(X,\mathcal O(D))\longrightarrow H^1(X,\mathcal O(D'))\longrightarrow H^1(X,i_*k(x))=0。
\end{aligned}
$$
这里所有上同调都取在 $X$ 上。这说明
$$
\chi(\mathcal O(D'))=\chi(\mathcal O(D))+1，
$$
从而得到所需结论。同样地，通过“减去” $[x]$ 向另一个方向作归纳；计算完全类似。 $\square$

借助刚刚证明的层上同调的力量，只需几行就得到了黎曼–洛赫定理。

现在假设 $k$ 不是代数闭域，$X$ 是光滑射影曲线且几何连通，即 $X\otimes_k\bar k$ 是连通的。此时仍有
$$
0\longrightarrow k^\times\longrightarrow K(X)^\times\longrightarrow\operatorname{Div}(X)\longrightarrow\operatorname{Pic}(X)\longrightarrow0。
$$
不过需要稍微不同地定义次数函数：
$$
\deg\left(\sum n_x[x]\right)=\sum n_x\deg(k(x)/k)。
$$
这显然是代数闭域上原次数映射的推广。同样，次数函数可以下降到 $\operatorname{Pic}(X)$ 上，并且
$$
\chi(X,L)=\deg L+1-g，
$$
证明也完全相同，只需注意
$$
\chi(X,i_*k(x))=\dim_k k(x)=\deg(k(x)/k)。
$$
注意到
$$
\chi(X,L)=\chi(X_{\bar k},L_{\bar k})，
$$
因为
$$
H^i(X_{\bar k},L_{\bar k})=H^i(X,L)\otimes_k\bar k，
$$
这也说明 $\deg L$ 与 $\deg L_{\bar k}$ 相等。也可以直接验证这一点，从而由 $k$ 的代数闭包上的黎曼–洛赫定理推出 $k$ 上的黎曼–洛赫定理。若要用上学期的语言表述黎曼–洛赫定理，还需要更多工具。

**定理 17.11（Serre 对偶 I）**：设 $k$ 是一个域，$X$ 是 $k$ 上的紧合光滑概形。则对 $X$ 上的任意向量丛 $\xi$，存在典范同构
$$
H^i(X,\omega_{X/k}\otimes\xi^\vee)=\operatorname{Hom}_k\bigl(H^{d-i}(X,\xi),k\bigr)，
$$
其中 $0\le i\le d=\dim X$，并且
$$
\omega_{X/k}=\bigwedge^d\Omega^1_{X/k}
$$
是 $\Omega^1_{X/k}$ 的最高外幂，称为典范线丛。

将 $X$ 特化为曲线，取 $i=0$、$\xi=L$，得到
$$
\dim_kH^1(X,L)=\dim_kH^0(X,\Omega^1_{X/k}\otimes L^\vee)。
$$

对于所有相干层 $M$，甚至还有一种表述，只要 $M^\vee$ 具有良好性质即可。在这种情形下需要使用 Ext 函子。

**定义 17.12**：设 $A$ 是一个环，$M,N$ 是两个 $A$-模。定义 $\operatorname{Ext}_A^i(M,N)$ 为函子 $N\mapsto\operatorname{Hom}_A(M,N)$ 的第 $i$ 个右导出函子。类似地，若 $(X,\mathcal O_X)$ 是一个环化空间，则定义 $\operatorname{Ext}_{(X,\mathcal O_X)}^i(M,N)$ 为函子 $N\mapsto\operatorname{Hom}_X(M,N)$ 的第 $i$ 个右导出函子。

**命题 17.13**：设 $X$ 是一个概形，$N$ 是拟凝聚层，则
$$
\operatorname{Ext}_X^i(\mathcal O_X,N)\simeq H^i(X,N)。
$$
更一般地，若 $\xi$ 是一个向量丛（即局部有限自由的 $\mathcal O_X$-模），则
$$
\operatorname{Ext}_X^i(\xi,N)\simeq H^i(X,N\otimes\xi^\vee)。
$$

*证明*：对第一个断言，注意到等式两边都是函子
$$
N\longmapsto\operatorname{Hom}_X(\mathcal O_X,N)\simeq\Gamma(X,N)
$$
的右导出函子，其中最后一个同构由 Yoneda 引理给出。

对第二个断言，注意 $-\otimes_{\mathcal O_X}\xi^\vee$ 是正合的，并且保持内射对象（因为它有一个正合的左伴随 $-\otimes_{\mathcal O_X}\xi$）。因此两边都是函子
$$
\begin{aligned}
N&\longmapsto\operatorname{Hom}_X(\xi,N)\\
&\simeq\operatorname{Hom}_X(\mathcal O_X,N\otimes\xi^\vee)\\
&\simeq(N\otimes\xi^\vee)(X)
\end{aligned}
$$
的右导出函子。 $\square$

现在可以将 Serre 对偶重新表述为下列定理。

**定理 17.14（Serre 对偶 II）**：设 $k$ 是一个域，$X$ 是 $\operatorname{Spec}k$ 上的紧合光滑概形，满足
$$
H^0(X,\mathcal O_X)\simeq k，\qquad d=\dim X，\qquad\omega_{X/k}=\bigwedge^d\Omega^1_{X/k}，
$$
其中 $\omega_{X/k}$ 是典范线丛（对偶化层）。

1. 对任意相干层 $\xi$，存在一个（典范）同构
   $$
   H^d(X,\omega_{X/k})\longrightarrow k。
   $$
2. 自然配对
   $$
   \operatorname{Ext}_X^i(\xi,\omega_{X/k})\times H^{d-i}(X,\xi)\longrightarrow H^d(X,\omega_{X/k})\simeq k
   $$
   是完美的，即它诱导典范同构
   $$
   \operatorname{Ext}_X^i(\xi,\omega_{X/k})\simeq H^{d-i}(X,\xi)^\vee。
   $$

完整证明将占用接下来的几讲。

[^校注-17-谱序列]: 校注：原文写 $\operatorname{Tor}_p^B$ 及目标 $H^{p+1}$；在此处 $p\le0$ 的上同调指标约定下，应为 $\operatorname{Tor}_{-p}^B$ 和总次数 $H^{p+q}$，译文据此订正。

[^校注-17-核像]: 校注：原图左端误画为 $0\to Z^1\to C_f^0$；按 $Z^1=\ker(d^1)=\operatorname{im}(d^0)$，应为 $C_f^0\twoheadrightarrow Z^1\hookrightarrow C_f^1$。右端同样按 $C_f^{m-1}\twoheadrightarrow Z^m\hookrightarrow C_f^m$ 排列。

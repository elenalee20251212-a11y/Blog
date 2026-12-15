---
title: Real Analysis 第四章 6 紧算子
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 23
---

# 4 Hilbert 空间：导论

## 6 紧算子

使用 Hilbert 空间 $\mathcal H$ 中的序列紧性概念：若集合 $X\subset\mathcal H$ 中的每个数列 $\{f_n\}$ 都有子列 $\{f_{n_k}\}$ 在范数下收敛到 $X$ 中某个元素，则称 $X$ 是紧集。令 $\mathcal H$ 为 Hilbert 空间，$B$ 为其中的闭单位球：
$$
B=\{f\in\mathcal H:\|f\|\le1\}.
$$
初等实分析中的一个熟知结果是，有限维欧几里得空间中的闭有界集是紧集。但这一结论不适用于无限维情形。事实上，此时单位球虽闭且有界，却不紧。为此，考虑由标准正交向量 $\{e_n\}$ 构成的数列。由勾股定理，若 $n\ne m$，则 $\|e_n-e_m\|^2=2$，所以 $\{e_n\}$ 没有收敛子列。

在无限维情形，若线性算子 $T:\mathcal H\to\mathcal H$ 使得
$$
T(B)=\{g\in\mathcal H:g=T(f)\text{ 对某个 }f\in B\}
$$
的闭包是紧集，则称 $T$ 为**紧算子**。等价地，若对 $\mathcal H$ 中任一有界数列 $\{f_k\}$，都有子列 $\{f_{n_k}\}$ 使 $Tf_{n_k}$ 收敛，则 $T$ 是紧算子。注意，紧算子自动有界。

如上所述，一般的线性变换并不紧（例如恒等算子就不是）。不过，若 $T$ 是有限秩算子，即其值域有限维，则它自动紧。研究紧算子能使我们获得与通常的（有限维）线性代数定理最接近的类比。下述命题给出紧算子的一些相关解析性质。

**命题 6.1**：设 $T$ 是 $\mathcal H$ 上的有界线性算子。

(i) 若 $S$ 是 $\mathcal H$ 上的紧算子，则 $ST$ 与 $TS$ 也紧。

(ii) 若 $\{T_n\}$ 是紧线性算子族，且当 $n\to\infty$ 时 $\|T_n-T\|\to0$，则 $T$ 紧。

(iii) 反过来，若 $T$ 紧，则存在有限秩算子列 $\{T_n\}$，使 $\|T_n-T\|\to0$。

(iv) $T$ 紧，当且仅当 $T^*$ 紧。

*证明*：(i) 立即可得。(ii) 使用对角化论证。设 $\{f_k\}$ 是 $\mathcal H$ 中有界数列。由于 $T_1$ 紧，可从 $\{f_k\}$ 中抽取子列 $\{f_{1,k}\}_{k=1}^{\infty}$，使 $T_1(f_{1,k})$ 收敛。从 $\{f_{1,k}\}$ 中可再抽出子列 $\{f_{2,k}\}_{k=1}^{\infty}$，使 $T_2(f_{2,k})$ 收敛，如此继续。令 $g_k=f_{k,k}$，断言 $\{T(g_k)\}$ 是 Cauchy 列。事实上，
$$
\begin{aligned}
\|T(g_k)-T(g_\ell)\|\le{}&\|T(g_k)-T_m(g_k)\|+\|T_m(g_k)-T_m(g_\ell)\|\\
&+\|T_m(g_\ell)-T(g_\ell)\|.
\end{aligned}
$$
由于 $\|T-T_m\|\to0$ 且 $\{g_k\}$ 有界，取充分大的 $m$，便可使首项与末项都小于 $\epsilon/3$；这个 $m$ 不依赖于 $k,\ell$。固定此 $m$，由构造可知，当 $k,\ell$ 充分大时，$\|T_m(g_k)-T_m(g_\ell)\|<\epsilon/3$。这证明了断言，故 $\{T(g_k)\}$ 在 $\mathcal H$ 中收敛。

为证明 (iii)，取 $\mathcal H$ 的一组标准正交基 $\{e_k\}_{k=1}^{\infty}$，并令 $Q_n$ 是到由 $k>n$ 的 $e_k$ 张成的子空间上的正交投影。若 $g\sim\sum_{k=1}^{\infty}a_ke_k$，则 $Q_n(g)\sim\sum_{k>n}a_ke_k$，且对任意 $g\in\mathcal H$，$\|Q_ng\|^2$ 随 $n$ 递减并趋于 $0$。断言 $\|Q_nT\|\to0$。若不然，存在 $c>0$，使 $\|Q_nT\|\ge c$，因此对每个 $n$，可取 $\|f_n\|=1$ 且 $\|Q_nTf_n\|\ge c$。由 $T$ 的紧性，可选取适当子列 $\{f_{n_k}\}$，使 $Tf_{n_k}\to g$，其中 $g\in\mathcal H$。然而 $Q_{n_k}(g)=Q_{n_k}Tf_{n_k}-Q_{n_k}(Tf_{n_k}-g)$，所以当 $k$ 充分大时，$\|Q_{n_k}(g)\|\ge c/2$。这与 $\|Q_ng\|\to0$ 矛盾，故 $\|Q_nT\|\to0$。令 $P_n$ 为到由 $e_1,\ldots,e_n$ 张成的有限维空间上的补投影，则 $I=P_n+Q_n$，而 $\|Q_nT\|\to0$ 意味着 $\|P_nT-T\|\to0$。每个 $P_nT$ 都是有限秩算子，(iii) 得证。

最后，若 $T$ 紧，则 $\|P_nT-T\|\to0$ 蕴含 $\|T^*P_n-T^*\|\to0$；显然 $T^*P_n$ 仍为有限秩算子。于是由 (ii) 即得 (iv) 的一个方向。将同一结论应用于 $T^*$，并利用 $(T^*)^*=T$，可得反向，命题得证。

现在对紧算子再作两点观察。

• 若 $T$ 关于某组特征向量基 $\{\varphi_k\}$ 对角化，相应特征值为 $\{\lambda_k\}$，则 $T$ 紧，当且仅当 $|\lambda_k|\to0$。（见练习 25。）

• 每个 Hilbert–Schmidt 算子都是紧算子。

为证明第二点，回忆 $L^2(\mathbb R^d)$ 上的 Hilbert–Schmidt 算子由下式给出：
$$
T(f)(x)=\int_{\mathbb R^d}K(x,y)f(y)\,dy,\qquad K\in L^2(\mathbb R^d\times\mathbb R^d).
$$
若 $\{\varphi_k\}_{k=1}^{\infty}$ 是 $L^2(\mathbb R^d)$ 的标准正交基，则 $\{\varphi_k(x)\varphi_\ell(y)\}_{k,\ell\ge1}$ 是 $L^2(\mathbb R^d\times\mathbb R^d)$ 的标准正交基；这一简单事实的证明提纲见练习 7。因此
$$
K(x,y)\sim\sum_{k,\ell=1}^{\infty}a_{k\ell}\varphi_k(x)\varphi_\ell(y),\qquad \sum_{k,\ell}|a_{k\ell}|^2<\infty.
$$
定义算子
$$
T_nf(x)=\int_{\mathbb R^d}K_n(x,y)f(y)\,dy,\qquad K_n(x,y)=\sum_{k,\ell=1}^{n}a_{k\ell}\varphi_k(x)\varphi_\ell(y).
$$
每个 $T_n$ 的值域有限维，故为紧算子。此外，依照 $K_n$ 的定义，
$$
\|K-K_n\|_{L^2(\mathbb R^d\times\mathbb R^d)}^2=\sum_{k\ge n\ \text{或}\ \ell\ge n}|a_{k\ell}|^2\longrightarrow0\qquad(n\to\infty).
$$
原书此处印作 $k\ge n$ 或 $\ell\ge n$；但由于 $K_n$ 已包含指标等于 $n$ 的项，等式中的尾和按定义应从严格大于 $n$ 开始，原式疑有误印。由命题 5.5，$\|T-T_n\|\le\|K-K_n\|_{L^2(\mathbb R^d\times\mathbb R^d)}$，再应用命题 6.1，便得 $T$ 紧。

关于紧算子的讨论，其高潮是无限维版本的线性代数中熟悉的对称矩阵对角化定理。沿用类似术语，若有界线性算子 $T$ 满足 $T^*=T$，则称 $T$ **对称**。（这类算子也称为“自伴”或“Hermitian”。）

**定理 6.2（谱定理）**：设 $T$ 是 Hilbert 空间 $\mathcal H$ 上的紧对称算子。则存在 $\mathcal H$ 的一组（标准正交）基 $\{\varphi_k\}_{k=1}^{\infty}$，其元素都是 $T$ 的特征向量。此外，若
$$
T\varphi_k=\lambda_k\varphi_k,
$$
则 $\lambda_k\in\mathbb R$，且当 $k\to\infty$ 时 $\lambda_k\to0$。

反过来，上述形式的每个算子都是紧且对称的。$\{\lambda_k\}$ 称为 $T$ 的谱。

**引理 6.3**：设 $T$ 是 Hilbert 空间 $\mathcal H$ 上的有界对称线性算子。

(i) 若 $\lambda$ 是 $T$ 的特征值，则 $\lambda$ 为实数。

(ii) 若 $f_1,f_2$ 是对应于两个不同特征值的特征向量，则 $f_1$ 与 $f_2$ 正交。

*证明*：为证明 (i)，先取非零特征向量 $f$，使 $T(f)=\lambda f$。由于 $T$ 对称（即 $T=T^*$），
$$
\lambda(f,f)=(Tf,f)=(f,Tf)=(f,\lambda f)=\overline\lambda(f,f),
$$
最后一个等号使用了内积关于第二个变量共轭线性的事实。因为 $f\ne0$，必有 $\lambda=\overline\lambda$，故 $\lambda\in\mathbb R$。

为证明 (ii)，设 $f_1,f_2$ 分别对应特征值 $\lambda_1,\lambda_2$。由 (i)，两者均为实数，并且
$$
\begin{aligned}
\lambda_1(f_1,f_2)&=(\lambda_1f_1,f_2)\\
&=(Tf_1,f_2)\\
&=(f_1,Tf_2)\\
&=(f_1,\lambda_2f_2)\\
&=\lambda_2(f_1,f_2).
\end{aligned}
$$
由假设 $\lambda_1\ne\lambda_2$，必有 $(f_1,f_2)=0$，引理得证。

下面的引理要用到：$T-\lambda I$ 的零空间中每个非零元素都是对应特征值 $\lambda$ 的特征向量。

**引理 6.4**：设 $T$ 紧，且 $\lambda\ne0$。则 $T-\lambda I$ 的零空间维数有限。此外，$T$ 的特征值至多可数，可记为 $\lambda_1,\ldots,\lambda_k,\ldots$，且当 $k\to\infty$ 时 $\lambda_k\to0$。更具体地，对每个 $\mu>0$，由满足 $|\lambda_k|>\mu$ 的特征值所对应特征向量张成的线性空间是有限维的。

原书本引理的陈述没有写出对称性，但证明后半借用了引理 6.3 中不同特征值对应特征向量的正交性；在谱定理的证明中应将 $T$ 理解为对称算子。

*证明*：记 $V_\lambda$ 为 $T-\lambda I$ 的零空间，即对应于 $\lambda$ 的特征子空间。若 $V_\lambda$ 非有限维，则其中存在一列标准正交向量 $\{\varphi_k\}$。由于 $T$ 紧，可取子列 $\{\varphi_{n_k}\}$，使 $T(\varphi_{n_k})$ 收敛。然而 $T(\varphi_{n_k})=\lambda\varphi_{n_k}$ 且 $\lambda\ne0$，于是 $\varphi_{n_k}$ 收敛，这与 $k\ne k'$ 时 $\|\varphi_{n_k}-\varphi_{n_{k'}}\|^2=2$ 矛盾。

只需证明对每个 $\mu>0$，绝对值大于 $\mu$ 的特征值只有有限多个，便可得到引理其余部分。仍用反证法。假设有无穷多个不同特征值的绝对值大于 $\mu$，取相应特征向量列 $\{\varphi_k\}$。由于这些特征值互不相同，由前一引理，$\{\varphi_k\}$ 两两正交；归一化后可假设它们标准正交。再次利用 $T$ 的紧性，可取子列使 $T(\varphi_{n_k})$ 收敛。又
$$
T(\varphi_{n_k})=\lambda_{n_k}\varphi_{n_k}.
$$
由于 $|\lambda_{n_k}|>\mu$，这便导致矛盾：$\{\varphi_k\}$ 是标准正交族，因而 $\|\lambda_{n_k}\varphi_{n_k}-\lambda_{n_j}\varphi_{n_j}\|^2=|\lambda_{n_k}|^2+|\lambda_{n_j}|^2\ge2\mu^2$。

**引理 6.5**：设 $T\ne0$ 是紧对称算子。则 $\|T\|$ 或 $-\|T\|$ 是 $T$ 的特征值。

*证明*：由前面观察 (7)，以下两者必有其一成立：
$$
\|T\|=\sup_{\|f\|=1}(Tf,f),\qquad\text{或}\qquad-\|T\|=\inf_{\|f\|=1}(Tf,f).
$$
假设第一种情形，即
$$
\lambda=\|T\|=\sup_{\|f\|=1}(Tf,f),
$$
并证明 $\lambda$ 是 $T$ 的特征值。另一种情形的证明类似。

取数列 $\{f_n\}\subset\mathcal H$，使 $\|f_n\|=1$ 且 $(Tf_n,f_n)\to\lambda$。由于 $T$ 紧，不妨再假设（必要时取子列）$\{Tf_n\}$ 收敛到 $g\in\mathcal H$。断言 $g$ 是对应特征值 $\lambda$ 的特征向量。首先注意到 $Tf_n-\lambda f_n\to0$，因为
$$
\begin{aligned}
\|Tf_n-\lambda f_n\|^2
&=\|Tf_n\|^2-2\lambda(Tf_n,f_n)+\lambda^2\|f_n\|^2\\
&\le\|T\|^2\|f_n\|^2-2\lambda(Tf_n,f_n)+\lambda^2\|f_n\|^2\\
&\le2\lambda^2-2\lambda(Tf_n,f_n)\longrightarrow0.
\end{aligned}
$$
由于 $Tf_n\to g$，必有 $\lambda f_n\to g$；又因 $T$ 连续，这说明 $\lambda Tf_n\to Tg$。所以 $\lambda g=Tg$。最后必须有 $g\ne0$；否则 $\|Tf_n\|\to0$，进而 $(Tf_n,f_n)\to0$，这与 $\lambda=\|T\|\ne0$ 矛盾。

现在已具备证明谱定理所需的工具。令 $S$ 为 $T$ 的所有特征向量所张成线性空间的闭包。由引理 6.5，$S$ 非空。目标是证明 $S=\mathcal H$。若不是，则由
$$
\tag{9}
S\oplus S^\perp=\mathcal H,
$$
$S^\perp\ne\{0\}$。只要证明 $S^\perp$ 中含有 $T$ 的特征向量，就会得到矛盾。首先，$T$ 保持分解 (9)：若 $f\in S$，则由定义 $Tf\in S$；若 $g\in S^\perp$，则因 $T$ 对称且把 $S$ 映到自身，
$$
(Tg,f)=(g,Tf)=0\quad\text{当 }g\in S^\perp,\ f\in S,
$$
故 $Tg\in S^\perp$。

现考虑算子 $T_1$，即 $T$ 在子空间 $S^\perp$ 上的限制。闭子空间 $S^\perp$ 继承 $\mathcal H$ 的 Hilbert 空间结构，且立即可见 $T_1$ 也是该空间上的紧对称算子。此外，若 $S^\perp$ 非零，则若 $T_1=0$，其中任意非零向量都是特征值 $0$ 的特征向量；若 $T_1\ne0$，由引理 6.5 可知 $T_1$ 在 $S^\perp$ 中有非零特征向量。这个向量显然也是 $T$ 的特征向量，因而导出矛盾。谱定理得证。

关于定理 6.2 有几点说明。若从定理陈述中去掉两个假设之一（紧性或对称性），$T$ 可能没有特征向量。（见练习 32、33。）然而，对一般有界对称线性变换，谱定理仍有适当的推广。其表述与证明需要进一步的思想，留待第六章讨论。
